        // MODULE 7: countdowns.js
        // Live ticking Countdown Timer & Days-Until / Days-Since counter widgets
        // =========================================================================

        function computeCountdownParts(targetDateStr) {
            const target = targetDateStr ? new Date(targetDateStr).getTime() : Date.now();
            const diff = target - Date.now();
            if (isNaN(target) || diff <= 0) {
                return { completed: true, days: '00', hours: '00', mins: '00', secs: '00' };
            }
            const totalSec = Math.floor(diff / 1000);
            const days = String(Math.floor(totalSec / 86400)).padStart(2, '0');
            const hours = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0');
            const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
            const secs = String(totalSec % 60).padStart(2, '0');
            return { completed: false, days, hours, mins, secs };
        }

        function buildCountdownWidget(block) {
            const container = document.createElement('div');
            container.className = 'my-3';
            const parts = computeCountdownParts(block.targetDate);

            const configHtml = block.editing ? `
                <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 flex flex-wrap items-center gap-2 text-xs">
                    <input id="cd-title-${block.id}" type="text" value="${escapeHtml(block.title || '')}" placeholder="Event title"
                        class="flex-1 min-w-[160px] px-2.5 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                    <input id="cd-target-${block.id}" type="datetime-local" value="${escapeHtml(block.targetDate || formatFutureDatetimeLocal(7, 12, 0))}"
                        class="px-2.5 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500 font-mono">
                    <button type="button" onclick="saveCountdownWidget('${block.id}')"
                        class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors">
                        Save
                    </button>
                </div>
            ` : '';

            container.innerHTML = `
                <div data-countdown-block-id="${block.id}" class="p-4 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-gradient-to-br from-indigo-500/5 via-white to-sky-500/5 dark:from-indigo-950/30 dark:via-notion-darkSidebar dark:to-sky-950/20 shadow-sm space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0">
                            <i data-lucide="timer" class="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0"></i>
                            <span class="font-semibold text-sm truncate">${escapeHtml(block.title || 'Countdown Timer')}</span>
                        </div>
                        <button type="button" onclick="toggleCountdownEdit('${block.id}')"
                            class="px-2.5 py-0.5 text-[11px] font-medium rounded-md border border-notion-border dark:border-notion-darkBorder bg-white/80 dark:bg-zinc-800/80 hover:bg-notion-hover transition-colors shrink-0">
                            ${block.editing ? 'Close' : 'Edit'}
                        </button>
                    </div>

                    <div data-cd-complete class="${parts.completed ? '' : 'hidden'} p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-semibold text-center">
                        🎉 Milestone Reached! (${escapeHtml(block.title || 'Target Time')})
                    </div>

                    <div data-cd-grid class="${parts.completed ? 'hidden' : 'grid'} grid-cols-4 gap-2 text-center">
                        <div class="p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 border border-notion-border/80 dark:border-notion-darkBorder">
                            <div data-cd-days class="text-xl sm:text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">${parts.days}</div>
                            <div class="text-[10px] uppercase tracking-wider text-notion-muted mt-0.5">Days</div>
                        </div>
                        <div class="p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 border border-notion-border/80 dark:border-notion-darkBorder">
                            <div data-cd-hours class="text-xl sm:text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">${parts.hours}</div>
                            <div class="text-[10px] uppercase tracking-wider text-notion-muted mt-0.5">Hours</div>
                        </div>
                        <div class="p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 border border-notion-border/80 dark:border-notion-darkBorder">
                            <div data-cd-mins class="text-xl sm:text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">${parts.mins}</div>
                            <div class="text-[10px] uppercase tracking-wider text-notion-muted mt-0.5">Mins</div>
                        </div>
                        <div class="p-2.5 rounded-xl bg-white dark:bg-zinc-900/80 border border-notion-border/80 dark:border-notion-darkBorder">
                            <div data-cd-secs class="text-xl sm:text-2xl font-bold font-mono text-indigo-600 dark:text-indigo-400">${parts.secs}</div>
                            <div class="text-[10px] uppercase tracking-wider text-notion-muted mt-0.5">Secs</div>
                        </div>
                    </div>

                    ${configHtml}
                </div>
            `;
            return container;
        }

        function saveCountdownWidget(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            block.title = document.getElementById(`cd-title-${blockId}`)?.value.trim() || 'Countdown Timer';
            block.targetDate = document.getElementById(`cd-target-${blockId}`)?.value || formatFutureDatetimeLocal(7, 12, 0);
            block.editing = false;
            touchPage(page);
            renderBlocks();
        }

        function toggleCountdownEdit(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.editing = !block.editing;
            renderBlocks();
        }

        function updateAllCountdowns() {
            const page = getActivePage();
            if (!page) return;
            (page.blocks || []).forEach(block => {
                if (block.type !== 'countdown') return;
                const el = document.querySelector(`[data-countdown-block-id="${block.id}"]`);
                if (!el) return;
                const parts = computeCountdownParts(block.targetDate);
                const grid = el.querySelector('[data-cd-grid]');
                const doneBanner = el.querySelector('[data-cd-complete]');
                if (parts.completed) {
                    if (grid) grid.classList.add('hidden');
                    if (doneBanner) doneBanner.classList.remove('hidden');
                } else {
                    if (grid) {
                        grid.classList.remove('hidden');
                        grid.classList.add('grid');
                    }
                    if (doneBanner) doneBanner.classList.add('hidden');
                    const dEl = el.querySelector('[data-cd-days]');
                    const hEl = el.querySelector('[data-cd-hours]');
                    const mEl = el.querySelector('[data-cd-mins]');
                    const sEl = el.querySelector('[data-cd-secs]');
                    if (dEl) dEl.textContent = parts.days;
                    if (hEl) hEl.textContent = parts.hours;
                    if (mEl) mEl.textContent = parts.mins;
                    if (sEl) sEl.textContent = parts.secs;
                }
            });
        }

        function startCountdownTicker() {
            if (countdownIntervalId) clearInterval(countdownIntervalId);
            countdownIntervalId = setInterval(updateAllCountdowns, 1000);
        }

        function computeDayCounterDiff(targetDateKey) {
            const now = new Date();
            const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
            const target = parseDateKey(targetDateKey).getTime();
            return Math.round((target - todayMidnight) / 86400000);
        }

        function buildDayCounterWidget(block) {
            const container = document.createElement('div');
            container.className = 'my-3';

            const targetDate = block.targetDate || toDateKey(new Date());
            const mode = block.mode === 'since' ? 'since' : 'until';
            const rawDiff = computeDayCounterDiff(targetDate);
            const displayDays = mode === 'since' ? Math.max(0, -rawDiff) : Math.max(0, rawDiff);

            const statusBadgeText = mode === 'since'
                ? (rawDiff === 0 ? 'Started Today' : rawDiff < 0 ? `${displayDays} ${displayDays === 1 ? 'Day' : 'Days'} Since` : `Starts in ${rawDiff}d`)
                : (rawDiff === 0 ? 'Today is the Day!' : rawDiff > 0 ? `${displayDays} ${displayDays === 1 ? 'Day' : 'Days'} Left` : `${Math.abs(rawDiff)}d Ago`);

            const configHtml = block.editing ? `
                <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 flex flex-wrap items-center gap-2 text-xs">
                    <input id="dc-title-${block.id}" type="text" value="${escapeHtml(block.title || '')}" placeholder="Milestone name"
                        class="flex-1 min-w-[150px] px-2.5 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                    <input id="dc-date-${block.id}" type="date" value="${escapeHtml(targetDate)}"
                        class="px-2.5 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500 font-mono">
                    <div class="flex rounded-lg border border-notion-border dark:border-notion-darkBorder overflow-hidden">
                        <button type="button" onclick="setDayCounterMode('${block.id}', 'until')"
                            class="px-2.5 py-1.5 ${mode === 'until' ? 'bg-indigo-600 text-white font-semibold' : 'bg-white dark:bg-zinc-800 text-notion-muted'}">Until</button>
                        <button type="button" onclick="setDayCounterMode('${block.id}', 'since')"
                            class="px-2.5 py-1.5 ${mode === 'since' ? 'bg-indigo-600 text-white font-semibold' : 'bg-white dark:bg-zinc-800 text-notion-muted'}">Since</button>
                    </div>
                    <button type="button" onclick="saveDayCounterWidget('${block.id}')"
                        class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors">
                        Save
                    </button>
                </div>
            ` : '';

            container.innerHTML = `
                <div class="p-4 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-notion-darkSidebar/70 shadow-sm space-y-3">
                    <div class="flex items-center justify-between gap-3">
                        <div class="flex items-center gap-3 min-w-0">
                            <div class="px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/25 text-amber-700 dark:text-amber-300 text-center shrink-0">
                                <div class="text-xl font-extrabold font-mono leading-none">${displayDays}</div>
                                <div class="text-[9px] uppercase font-semibold tracking-wider mt-0.5">${mode === 'since' ? 'Days Since' : 'Days To Go'}</div>
                            </div>
                            <div class="min-w-0">
                                <div class="font-semibold text-sm truncate">${escapeHtml(block.title || 'Milestone Day Counter')}</div>
                                <div class="text-xs text-notion-muted flex items-center gap-2 mt-0.5">
                                    <span>${escapeHtml(formatDisplayDate(targetDate))}</span>
                                    <span>•</span>
                                    <span class="font-medium text-amber-700 dark:text-amber-300">${escapeHtml(statusBadgeText)}</span>
                                </div>
                            </div>
                        </div>
                        <button type="button" onclick="toggleDayCounterEdit('${block.id}')"
                            class="px-2.5 py-0.5 text-[11px] font-medium rounded-md border border-notion-border dark:border-notion-darkBorder hover:bg-notion-hover dark:hover:bg-notion-darkHover transition-colors shrink-0">
                            ${block.editing ? 'Close' : 'Edit'}
                        </button>
                    </div>
                    ${configHtml}
                </div>
            `;
            return container;
        }

        function setDayCounterMode(blockId, mode) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.mode = mode;
            touchPage(page);
            renderBlocks();
        }

        function saveDayCounterWidget(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.title = document.getElementById(`dc-title-${blockId}`)?.value.trim() || 'Milestone Day Counter';
            block.targetDate = document.getElementById(`dc-date-${blockId}`)?.value || toDateKey(new Date());
            block.editing = false;
            touchPage(page);
            renderBlocks();
        }

        function toggleDayCounterEdit(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.editing = !block.editing;
            renderBlocks();
        }

        // =========================================================================
