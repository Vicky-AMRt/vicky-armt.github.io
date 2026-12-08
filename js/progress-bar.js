        // MODULE 4: progress-bar.js
        // Progress Bar widget: Manual sliders, This Page, Selected Pages, & Tasks
        // =========================================================================

        function computeDateRangeProgressMetrics(block) {
            const startDate = block.startDate || toDateKey(new Date());
            const targetDate = block.targetDate || addDaysToDateKey(new Date(), 30);
            const start = parseDateKey(startDate);
            const target = parseDateKey(targetDate);
            const now = new Date();
            const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const total = Math.max(1, Math.round((target.getTime() - start.getTime()) / 86400000));
            const completed = Math.min(total, Math.max(0, Math.round((today.getTime() - start.getTime()) / 86400000)));
            const pct = Math.round((completed / total) * 100);

            return {
                mode: 'date_range',
                pct,
                completed,
                total,
                startDate,
                targetDate,
                fractionLabel: `${completed} / ${total} days`
            };
        }

        function computeProgressMetrics(block, activePage) {
            const mode = block.mode || 'manual';

            if (mode === 'date_range') {
                return computeDateRangeProgressMetrics(block);
            }

            if (mode === 'page_todos') {
                const pageTodos = (activePage?.blocks || []).filter(b => b.type === 'todo');
                const total = pageTodos.length;
                const completed = pageTodos.filter(b => Boolean(b.checked)).length;
                const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                return {
                    mode,
                    pct,
                    completed,
                    total,
                    fractionLabel: `${completed} / ${total} ${total === 1 ? 'task' : 'tasks'}`
                };
            }

            if (mode === 'selected_pages') {
                const includeDb = block.includeDbTasks !== false;
                const pageMap = new Map((workspaceState.pages || []).map(p => [p.id, p]));
                const validPages = (block.linkedPageIds || [])
                    .map(pid => pageMap.get(pid))
                    .filter(Boolean);

                let total = 0;
                let completed = 0;
                const breakdown = validPages.map(p => {
                    const summary = getPageTaskSummary(p, includeDb);
                    total += summary.total;
                    completed += summary.completed;
                    return {
                        id: p.id,
                        title: p.title || 'Untitled',
                        icon: p.icon || '📄',
                        completed: summary.completed,
                        total: summary.total
                    };
                });

                const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                return {
                    mode,
                    pct,
                    completed,
                    total,
                    trackedPages: breakdown,
                    fractionLabel: `${completed} / ${total} ${total === 1 ? 'task' : 'tasks'}`
                };
            }

            if (mode === 'selected_tasks') {
                const allTasks = getAvailableTasksForProgress(activePage);
                const taskMap = new Map(allTasks.map(t => [t.key, t]));
                const validLinked = (block.linkedTaskIds || [])
                    .map(key => taskMap.get(key))
                    .filter(Boolean);
                const total = validLinked.length;
                const completed = validLinked.filter(t => t.completed).length;
                const pct = total > 0 ? Math.round((completed / total) * 100) : 0;
                return {
                    mode,
                    pct,
                    completed,
                    total,
                    fractionLabel: `${completed} / ${total} ${total === 1 ? 'task' : 'tasks'}`
                };
            }

            const maxVal = Math.max(1, Number(block.max) || 100);
            const curVal = Math.min(maxVal, Math.max(0, Number(block.current) || 0));
            const pct = Math.round((curVal / maxVal) * 100);
            return {
                mode: 'manual',
                pct,
                completed: curVal,
                total: maxVal,
                fractionLabel: `${curVal} / ${maxVal}`
            };
        }

        function buildProgressWidget(block) {
            const container = document.createElement('div');
            container.className = 'my-3';

            const activePage = getActivePage();
            const metrics = computeProgressMetrics(block, activePage);
            const mode = metrics.mode;
            const isLinkedMode = mode === 'page_todos' || mode === 'selected_pages' || mode === 'selected_tasks';
            const isDateMode = mode === 'date_range';
            const maxVal = Math.max(1, Number(block.max) || 100);
            const curVal = Math.min(maxVal, Math.max(0, Number(block.current) || 0));
            const colorKey = block.color || 'indigo';
            const theme = PROGRESS_COLORS[colorKey] || PROGRESS_COLORS.indigo;

            let configPanelHtml = '';
            if (block.editing) {
                const modeSelectorHtml = `
                    <div class="space-y-2">
                        <div class="text-[11px] font-semibold uppercase tracking-wider text-notion-muted">Advancement Mode</div>
                        <div class="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
                            <button type="button" onclick="setProgressMode('${block.id}', 'manual')"
                                class="px-2.5 py-2 rounded-lg border text-left transition-colors ${
                                    mode === 'manual'
                                        ? 'border-indigo-500 bg-indigo-500/10 text-notion-text dark:text-notion-darkText font-semibold'
                                        : 'border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800/70 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText'
                                }">
                                <div class="text-xs">Manual</div>
                                <div class="text-[10px] opacity-75 font-normal">Slider & numbers</div>
                            </button>
                            <button type="button" onclick="setProgressMode('${block.id}', 'page_todos')"
                                class="px-2.5 py-2 rounded-lg border text-left transition-colors ${
                                    mode === 'page_todos'
                                        ? 'border-indigo-500 bg-indigo-500/10 text-notion-text dark:text-notion-darkText font-semibold'
                                        : 'border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800/70 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText'
                                }">
                                <div class="text-xs">This Page</div>
                                <div class="text-[10px] opacity-75 font-normal">Current page to-dos</div>
                            </button>
                            <button type="button" onclick="setProgressMode('${block.id}', 'selected_pages')"
                                class="px-2.5 py-2 rounded-lg border text-left transition-colors ${
                                    mode === 'selected_pages'
                                        ? 'border-indigo-500 bg-indigo-500/10 text-notion-text dark:text-notion-darkText font-semibold'
                                        : 'border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800/70 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText'
                                }">
                                <div class="text-xs">Selected Pages</div>
                                <div class="text-[10px] opacity-75 font-normal">Track chosen pages</div>
                            </button>
                            <button type="button" onclick="setProgressMode('${block.id}', 'selected_tasks')"
                                class="px-2.5 py-2 rounded-lg border text-left transition-colors ${
                                    mode === 'selected_tasks'
                                        ? 'border-indigo-500 bg-indigo-500/10 text-notion-text dark:text-notion-darkText font-semibold'
                                        : 'border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800/70 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText'
                                }">
                                <div class="text-xs">Specific Tasks</div>
                                <div class="text-[10px] opacity-75 font-normal">Individual items</div>
                            </button>
                            <button type="button" onclick="setProgressMode('${block.id}', 'date_range')"
                                class="px-2.5 py-2 rounded-lg border text-left transition-colors ${
                                    mode === 'date_range'
                                        ? 'border-indigo-500 bg-indigo-500/10 text-notion-text dark:text-notion-darkText font-semibold'
                                        : 'border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800/70 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText'
                                }">
                                <div class="text-xs">Date Range</div>
                                <div class="text-[10px] opacity-75 font-normal">Advance over time</div>
                            </button>
                        </div>
                    </div>
                `;

                if (mode === 'manual') {
                    configPanelHtml = `
                        <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 space-y-3 text-xs">
                            ${modeSelectorHtml}
                            <div class="flex flex-wrap items-center gap-3 pt-1">
                                <label class="flex items-center gap-1.5 text-notion-muted">
                                    <span>Current:</span>
                                    <input type="number" min="0" value="${curVal}" onchange="updateProgressBounds('${block.id}', this.value, null)"
                                        class="w-20 px-2 py-1 rounded border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 text-notion-text dark:text-notion-darkText font-mono">
                                </label>
                                <label class="flex items-center gap-1.5 text-notion-muted">
                                    <span>Target / Max:</span>
                                    <input type="number" min="1" value="${maxVal}" onchange="updateProgressBounds('${block.id}', null, this.value)"
                                        class="w-20 px-2 py-1 rounded border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 text-notion-text dark:text-notion-darkText font-mono">
                                </label>
                            </div>
                        </div>
                    `;
                } else if (mode === 'date_range') {
                    const startDate = block.startDate || toDateKey(new Date());
                    const targetDate = block.targetDate || addDaysToDateKey(new Date(), 30);
                    configPanelHtml = `
                        <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 space-y-3 text-xs">
                            ${modeSelectorHtml}
                            <div class="flex flex-wrap items-center gap-3 pt-1">
                                <label class="flex items-center gap-1.5 text-notion-muted">
                                    <span>Start date:</span>
                                    <input type="date" value="${escapeHtml(startDate)}" onchange="updateProgressDateRange('${block.id}', 'startDate', this.value)"
                                        class="px-2 py-1 rounded border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 text-notion-text dark:text-notion-darkText">
                                </label>
                                <label class="flex items-center gap-1.5 text-notion-muted">
                                    <span>Target date:</span>
                                    <input type="date" value="${escapeHtml(targetDate)}" onchange="updateProgressDateRange('${block.id}', 'targetDate', this.value)"
                                        class="px-2 py-1 rounded border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 text-notion-text dark:text-notion-darkText">
                                </label>
                            </div>
                        </div>
                    `;
                } else if (mode === 'page_todos') {
                    const pageTodos = (activePage?.blocks || []).filter(b => b.type === 'todo');
                    configPanelHtml = `
                        <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 space-y-3 text-xs">
                            ${modeSelectorHtml}
                            <div class="p-3 rounded-lg bg-notion-sidebar/80 dark:bg-zinc-800/60 border border-notion-border/80 dark:border-notion-darkBorder space-y-2">
                                <div class="flex items-center justify-between">
                                    <span class="font-medium text-notion-text dark:text-notion-darkText">Tracked To-dos on This Page (${pageTodos.length})</span>
                                    <button type="button" onclick="addLinkedTodoBelowProgress('${block.id}', false)"
                                        class="flex items-center gap-1 px-2 py-1 rounded-md bg-white dark:bg-zinc-800 border border-notion-border dark:border-notion-darkBorder hover:bg-notion-hover dark:hover:bg-zinc-700 text-[11px] font-medium transition-colors">
                                        <i data-lucide="plus" class="w-3 h-3"></i>
                                        <span>Add To-do</span>
                                    </button>
                                </div>
                                ${pageTodos.length === 0
                                    ? `<div class="text-[11px] text-notion-muted italic">No To-do checkboxes on this page yet. Add one to start auto-tracking!</div>`
                                    : `<div class="space-y-1 max-h-36 overflow-y-auto pr-1">
                                        ${pageTodos.map(t => `
                                            <div class="flex items-center justify-between gap-2 text-[11px] py-0.5">
                                                <span class="truncate ${t.checked ? 'line-through text-notion-muted' : 'text-notion-text dark:text-notion-darkText'}">
                                                    ${t.checked ? '✅' : '⬜'} ${escapeHtml(stripHtmlText(t.content).trim() || 'Untitled task')}
                                                </span>
                                                <span class="text-[10px] font-mono text-notion-muted shrink-0">${t.checked ? 'Done' : 'Open'}</span>
                                            </div>
                                        `).join('')}
                                    </div>`
                                }
                            </div>
                        </div>
                    `;
                } else if (mode === 'selected_pages') {
                    const selectedPageSet = new Set(block.linkedPageIds || []);
                    const includeDb = block.includeDbTasks !== false;
                    const allPages = workspaceState.pages || [];

                    configPanelHtml = `
                        <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 space-y-3 text-xs">
                            ${modeSelectorHtml}
                            <div class="p-3 rounded-lg bg-notion-sidebar/80 dark:bg-zinc-800/60 border border-notion-border/80 dark:border-notion-darkBorder space-y-2.5">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="font-medium text-notion-text dark:text-notion-darkText">
                                        Choose Which Pages to Track (${selectedPageSet.size} of ${allPages.length} selected)
                                    </span>
                                    <label class="flex items-center gap-1.5 text-[11px] text-notion-muted cursor-pointer select-none">
                                        <input type="checkbox" ${includeDb ? 'checked' : ''} onchange="toggleProgressIncludeDb('${block.id}', this.checked)"
                                            class="w-3.5 h-3.5 rounded accent-indigo-600 cursor-pointer">
                                        <span>Include Database rows</span>
                                    </label>
                                </div>
                                <div class="max-h-44 overflow-y-auto divide-y divide-notion-border/50 dark:divide-notion-darkBorder/50 border border-notion-border/70 dark:border-notion-darkBorder rounded-lg bg-white dark:bg-zinc-900/70">
                                    ${allPages.map(p => {
                                        const isChecked = selectedPageSet.has(p.id);
                                        const summary = getPageTaskSummary(p, includeDb);
                                        const isCurrent = p.id === activePage?.id;
                                        return `
                                            <label class="flex items-center justify-between gap-2 px-2.5 py-2 hover:bg-notion-hover/60 dark:hover:bg-zinc-800/80 cursor-pointer">
                                                <div class="flex items-center gap-2 min-w-0">
                                                    <input type="checkbox" ${isChecked ? 'checked' : ''}
                                                        onchange="toggleProgressLinkedPage('${block.id}', '${p.id}')"
                                                        class="w-3.5 h-3.5 rounded accent-indigo-600 shrink-0 cursor-pointer">
                                                    <span class="text-sm leading-none shrink-0">${escapeHtml(p.icon || '📄')}</span>
                                                    <span class="truncate text-[11px] font-medium text-notion-text dark:text-notion-darkText">${escapeHtml(p.title || 'Untitled')}</span>
                                                    ${isCurrent ? `<span class="px-1.5 py-0.2 rounded text-[9px] bg-zinc-500/15 text-notion-muted shrink-0">Current</span>` : ''}
                                                </div>
                                                <span class="px-2 py-0.5 rounded text-[10px] font-mono shrink-0 ${
                                                    summary.total > 0
                                                        ? (summary.completed === summary.total
                                                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                                            : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300')
                                                        : 'bg-zinc-500/10 text-notion-muted'
                                                }">
                                                    ${summary.completed}/${summary.total} tasks
                                                </span>
                                            </label>
                                        `;
                                    }).join('')}
                                </div>
                                <div class="text-[11px] text-notion-muted">
                                    Only the checked pages above contribute to this progress bar. Unchecked pages are ignored.
                                </div>
                            </div>
                        </div>
                    `;
                } else {
                    const allTasks = getAvailableTasksForProgress(activePage);
                    const selectedSet = new Set(block.linkedTaskIds || []);
                    configPanelHtml = `
                        <div class="pt-3 border-t border-notion-border/70 dark:border-notion-darkBorder/70 space-y-3 text-xs">
                            ${modeSelectorHtml}
                            <div class="p-3 rounded-lg bg-notion-sidebar/80 dark:bg-zinc-800/60 border border-notion-border/80 dark:border-notion-darkBorder space-y-2">
                                <div class="flex flex-wrap items-center justify-between gap-2">
                                    <span class="font-medium text-notion-text dark:text-notion-darkText">Select Dependent Tasks (${metrics.total} selected)</span>
                                    <div class="flex items-center gap-1.5">
                                        ${allTasks.length > 0 ? `
                                            <button type="button" onclick="selectAllProgressTasks('${block.id}')" class="px-2 py-0.5 text-[11px] rounded border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 hover:bg-notion-hover dark:hover:bg-zinc-700">All</button>
                                            <button type="button" onclick="clearProgressTasks('${block.id}')" class="px-2 py-0.5 text-[11px] rounded border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 hover:bg-notion-hover dark:hover:bg-zinc-700">Clear</button>
                                        ` : ''}
                                        <button type="button" onclick="addLinkedTodoBelowProgress('${block.id}', true)"
                                            class="flex items-center gap-1 px-2 py-0.5 rounded bg-indigo-600 text-white hover:bg-indigo-700 text-[11px] font-medium transition-colors">
                                            <i data-lucide="plus" class="w-3 h-3"></i>
                                            <span>New Task</span>
                                        </button>
                                    </div>
                                </div>
                                ${allTasks.length === 0
                                    ? `<div class="text-[11px] text-notion-muted italic py-1">No To-do checkboxes or Database rows found yet. Click <b>+ New Task</b> to create one!</div>`
                                    : `<div class="max-h-44 overflow-y-auto divide-y divide-notion-border/50 dark:divide-notion-darkBorder/50 border border-notion-border/70 dark:border-notion-darkBorder rounded-lg bg-white dark:bg-zinc-900/70">
                                        ${allTasks.map(task => {
                                            const isChecked = selectedSet.has(task.key);
                                            return `
                                                <label class="flex items-center justify-between gap-2 px-2.5 py-1.5 hover:bg-notion-hover/60 dark:hover:bg-zinc-800/80 cursor-pointer">
                                                    <div class="flex items-center gap-2 min-w-0">
                                                        <input type="checkbox" ${isChecked ? 'checked' : ''}
                                                            onchange="toggleProgressLinkedTask('${block.id}', '${escapeHtml(task.key)}')"
                                                            class="w-3.5 h-3.5 rounded accent-indigo-600 shrink-0 cursor-pointer">
                                                        <span class="truncate text-[11px] ${task.completed ? 'line-through text-notion-muted' : 'text-notion-text dark:text-notion-darkText'}">${escapeHtml(task.label)}</span>
                                                    </div>
                                                    <div class="flex items-center gap-1.5 shrink-0">
                                                        <span class="text-[10px] text-notion-muted hidden sm:inline">${escapeHtml(task.sourceLabel)}</span>
                                                        <span class="px-1.5 py-0.2 rounded text-[9px] font-semibold ${task.completed ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300' : 'bg-zinc-500/15 text-notion-muted'}">
                                                            ${task.completed ? 'Done' : 'Open'}
                                                        </span>
                                                    </div>
                                                </label>
                                            `;
                                        }).join('')}
                                    </div>`
                                }
                            </div>
                        </div>
                    `;
                }
            }

            let footerStatusHtml = '';
            if (mode === 'selected_pages') {
                const tracked = metrics.trackedPages || [];
                if (tracked.length === 0) {
                    footerStatusHtml = `
                        <button type="button" onclick="toggleProgressEdit('${block.id}')"
                            class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300 hover:bg-amber-500/20 transition-colors">
                            <i data-lucide="link-2" class="w-3.5 h-3.5 shrink-0"></i>
                            <span>No pages selected — click Configure to pick pages</span>
                        </button>
                    `;
                } else {
                    footerStatusHtml = `
                        <div class="flex flex-wrap items-center gap-1.5">
                            <span class="inline-flex items-center gap-1 text-[11px] text-notion-muted mr-0.5">
                                <i data-lucide="link-2" class="w-3 h-3 text-indigo-500"></i>
                                <span>Tracking:</span>
                            </span>
                            ${tracked.map(tp => `
                                <button type="button" onclick="selectPage('${tp.id}')" title="Open ${escapeHtml(tp.title)}"
                                    class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-notion-sidebar dark:bg-zinc-800/90 border border-notion-border/80 dark:border-notion-darkBorder text-notion-text dark:text-notion-darkText hover:border-indigo-500/50 transition-colors">
                                    <span>${escapeHtml(tp.icon)}</span>
                                    <span class="truncate max-w-[130px]">${escapeHtml(tp.title)}</span>
                                    <span class="font-mono text-[10px] text-notion-muted">(${tp.completed}/${tp.total})</span>
                                </button>
                            `).join('')}
                        </div>
                    `;
                }
            } else if (isLinkedMode) {
                footerStatusHtml = `
                    <button type="button" onclick="toggleProgressEdit('${block.id}')"
                        class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-notion-sidebar dark:bg-zinc-800/90 border border-notion-border/80 dark:border-notion-darkBorder text-notion-text dark:text-notion-darkText hover:bg-notion-hover dark:hover:bg-zinc-700/80 transition-colors">
                        <i data-lucide="link-2" class="w-3.5 h-3.5 text-indigo-500 shrink-0"></i>
                        <span>${mode === 'page_todos'
                            ? `Depends on this page's to-dos (${metrics.completed}/${metrics.total})`
                            : `Depends on ${metrics.total} selected ${metrics.total === 1 ? 'task' : 'tasks'} (${metrics.completed}/${metrics.total})`
                        }</span>
                    </button>
                `;
            } else if (isDateMode) {
                footerStatusHtml = `
                    <div data-progress-dates class="flex items-center gap-1.5 text-[11px] text-notion-muted">
                        <i data-lucide="calendar-range" class="w-3.5 h-3.5"></i>
                        <span>${escapeHtml(metrics.startDate)} to ${escapeHtml(metrics.targetDate)}</span>
                    </div>
                `;
            } else {
                footerStatusHtml = `
                    <div class="flex items-center gap-2.5 flex-1 min-w-[180px]">
                        <span class="text-[11px] text-notion-muted shrink-0">Adjust:</span>
                        <input type="range" min="0" max="${maxVal}" value="${curVal}"
                            oninput="updateProgressSliderLive('${block.id}', this.value)"
                            onchange="commitProgressValue('${block.id}', this.value)"
                            class="w-full h-1.5 bg-zinc-200 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-zinc-800 dark:accent-zinc-200">
                    </div>
                `;
            }

            container.innerHTML = `
                <div class="p-4 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-notion-darkSidebar/70 shadow-sm space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <div class="flex items-center gap-2 min-w-0 flex-1">
                            <span data-progress-pct class="px-2 py-0.5 rounded-md font-mono text-xs font-bold ${theme.badge} ${theme.text} shrink-0">${metrics.pct}%</span>
                            <div contenteditable="true" onblur="updateProgressTitle('${block.id}', this.innerText)"
                                class="font-semibold text-sm text-notion-text dark:text-notion-darkText truncate">${escapeHtml(block.title || 'Goal Progress')}</div>
                        </div>

                        <div class="flex items-center gap-2 shrink-0">
                            <span data-progress-frac class="font-mono text-xs text-notion-muted dark:text-notion-darkMuted">${escapeHtml(metrics.fractionLabel)}</span>
                            <button type="button" onclick="toggleProgressEdit('${block.id}')"
                                class="px-2.5 py-0.5 text-[11px] font-medium rounded-md border border-notion-border dark:border-notion-darkBorder hover:bg-notion-hover dark:hover:bg-notion-darkHover transition-colors">
                                ${block.editing ? 'Done' : 'Configure'}
                            </button>
                        </div>
                    </div>

                    <div class="w-full h-3 rounded-full bg-zinc-200/80 dark:bg-zinc-800 overflow-hidden p-0.5">
                        <div data-progress-fill class="h-full rounded-full ${theme.bar} transition-all duration-300 ease-out" style="width: ${metrics.pct}%"></div>
                    </div>

                    <div class="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                        ${footerStatusHtml}

                        <div class="flex items-center gap-1.5 ml-auto">
                            ${Object.entries(PROGRESS_COLORS).map(([key, val]) => `
                                <button type="button" onclick="setProgressColor('${block.id}', '${key}')" title="${val.name}"
                                    class="w-4 h-4 rounded-full ${val.swatch} transition-transform ${colorKey === key ? 'ring-2 ring-offset-1 ring-zinc-500 dark:ring-offset-zinc-900 scale-110' : 'opacity-65 hover:opacity-100'}"></button>
                            `).join('')}
                        </div>
                    </div>

                    ${configPanelHtml}
                </div>
            `;
            return container;
        }

        function setProgressMode(blockId, nextMode) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            block.mode = nextMode;
            if (nextMode === 'date_range') {
                const today = toDateKey(new Date());
                if (!block.startDate) block.startDate = today;
                if (!block.targetDate) block.targetDate = addDaysToDateKey(new Date(), 30);
            }
            if (nextMode === 'selected_pages' && !Array.isArray(block.linkedPageIds)) {
                block.linkedPageIds = [];
            }
            if (nextMode === 'selected_tasks' && !Array.isArray(block.linkedTaskIds)) {
                block.linkedTaskIds = [];
            }
            block.editing = true;
            touchPage(page);
            renderBlocks();
        }

        function updateProgressDateRange(blockId, field, value) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block || !['startDate', 'targetDate'].includes(field) || !value) return;
            block[field] = value;
            touchPage(page);
            renderBlocks();
        }

        function updateDateProgressWidgets() {
            const page = getActivePage();
            if (!page) return;
            page.blocks.filter(block => block.type === 'progress' && block.mode === 'date_range').forEach(block => {
                const wrapper = document.querySelector(`[data-block-id="${block.id}"]`);
                if (!wrapper) return;
                const metrics = computeDateRangeProgressMetrics(block);
                const pct = wrapper.querySelector('[data-progress-pct]');
                const fraction = wrapper.querySelector('[data-progress-frac]');
                const fill = wrapper.querySelector('[data-progress-fill]');
                if (pct) pct.textContent = `${metrics.pct}%`;
                if (fraction) fraction.textContent = metrics.fractionLabel;
                if (fill) fill.style.width = `${metrics.pct}%`;
            });
        }

        function startDateProgressTicker() {
            updateDateProgressWidgets();
            setInterval(updateDateProgressWidgets, 60000);
        }

        function toggleProgressLinkedPage(blockId, targetPageId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            if (!Array.isArray(block.linkedPageIds)) block.linkedPageIds = [];
            const idx = block.linkedPageIds.indexOf(targetPageId);
            if (idx >= 0) {
                block.linkedPageIds.splice(idx, 1);
            } else {
                block.linkedPageIds.push(targetPageId);
            }
            touchPage(page);
            renderBlocks();
        }

        function toggleProgressIncludeDb(blockId, checked) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.includeDbTasks = Boolean(checked);
            touchPage(page);
            renderBlocks();
        }

        function toggleProgressLinkedTask(blockId, taskKey) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            if (!Array.isArray(block.linkedTaskIds)) block.linkedTaskIds = [];
            const idx = block.linkedTaskIds.indexOf(taskKey);
            if (idx >= 0) {
                block.linkedTaskIds.splice(idx, 1);
            } else {
                block.linkedTaskIds.push(taskKey);
            }
            touchPage(page);
            renderBlocks();
        }

        function selectAllProgressTasks(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            const allTasks = getAvailableTasksForProgress(page);
            block.linkedTaskIds = allTasks.map(t => t.key);
            touchPage(page);
            renderBlocks();
        }

        function clearProgressTasks(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.linkedTaskIds = [];
            touchPage(page);
            renderBlocks();
        }

        function addLinkedTodoBelowProgress(progressBlockId, autoLink) {
            const page = getActivePage();
            if (!page) return;
            const idx = page.blocks.findIndex(b => b.id === progressBlockId);
            if (idx < 0) return;

            const newTodo = createBlockObject('todo');
            page.blocks.splice(idx + 1, 0, newTodo);

            if (autoLink) {
                const progressBlock = page.blocks[idx];
                if (!Array.isArray(progressBlock.linkedTaskIds)) progressBlock.linkedTaskIds = [];
                progressBlock.linkedTaskIds.push(`todo:${newTodo.id}`);
            }

            touchPage(page);
            renderBlocks();
            focusBlock(newTodo.id, 'start');
        }

        function updateProgressSliderLive(blockId, val) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.current = Number(val);
            const wrapper = document.querySelector(`[data-block-id="${blockId}"]`);
            if (wrapper) {
                const maxVal = Math.max(1, Number(block.max) || 100);
                const pct = Math.round((block.current / maxVal) * 100);
                const bar = wrapper.querySelector('[data-progress-fill]');
                const badge = wrapper.querySelector('[data-progress-pct]');
                const frac = wrapper.querySelector('[data-progress-frac]');
                if (bar) bar.style.width = `${pct}%`;
                if (badge) badge.textContent = `${pct}%`;
                if (frac) frac.textContent = `${block.current} / ${maxVal}`;
            }
        }

        function commitProgressValue(blockId, val) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.current = Number(val);
            touchPage(page);
            renderBlocks();
        }

        function updateProgressBounds(blockId, newCur, newMax) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            if (newMax !== null) block.max = Math.max(1, Number(newMax) || 100);
            if (newCur !== null) block.current = Math.max(0, Number(newCur) || 0);
            if (block.current > block.max) block.current = block.max;
            touchPage(page);
            renderBlocks();
        }

        function setProgressColor(blockId, colorKey) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.color = colorKey;
            touchPage(page);
            renderBlocks();
        }

        function updateProgressTitle(blockId, title) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.title = title.trim() || 'Goal Progress';
            touchPage(page);
        }

        function toggleProgressEdit(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.editing = !block.editing;
            renderBlocks();
        }

        // =========================================================================
