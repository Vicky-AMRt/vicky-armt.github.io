        // MODULE 5: calendar.js
        // Interactive monthly calendar widget with day selection & events
        // =========================================================================

        function buildCalendarWidget(block) {
            const today = new Date();
            const todayKey = toDateKey(today);
            const year = typeof block.viewYear === 'number' ? block.viewYear : today.getFullYear();
            const month = typeof block.viewMonth === 'number' ? block.viewMonth : today.getMonth();
            const selectedDate = block.selectedDate || todayKey;
            const eventsMap = block.events || {};
            const activeColor = block.draftColor || 'blue';

            const firstDayOfMonth = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const monthLabel = new Date(year, month, 1).toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
            const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

            let cellsHtml = '';
            for (let i = 0; i < firstDayOfMonth; i++) {
                cellsHtml += `<div class="h-14 sm:h-16 rounded-lg bg-notion-sidebar/40 dark:bg-zinc-900/30"></div>`;
            }

            for (let day = 1; day <= daysInMonth; day++) {
                const dateKey = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const dayEvents = eventsMap[dateKey] || [];
                const isToday = dateKey === todayKey;
                const isSelected = dateKey === selectedDate;

                const dotsHtml = dayEvents.slice(0, 3).map(ev => {
                    const c = EVENT_COLORS[ev.color] || EVENT_COLORS.blue;
                    return `<span class="w-1.5 h-1.5 rounded-full ${c.dot}"></span>`;
                }).join('');

                const firstEventPill = dayEvents[0]
                    ? `<div class="hidden sm:block mt-1 px-1 py-0.2 rounded text-[9px] truncate border ${(EVENT_COLORS[dayEvents[0].color] || EVENT_COLORS.blue).pill}">${escapeHtml(dayEvents[0].title)}</div>`
                    : '';

                cellsHtml += `
                    <button type="button" onclick="selectCalendarDate('${block.id}', '${dateKey}')"
                        class="h-14 sm:h-16 p-1.5 rounded-lg border text-left flex flex-col justify-between transition-all ${
                            isSelected
                                ? 'border-indigo-500 bg-indigo-500/10 ring-1 ring-indigo-500/40'
                                : 'border-notion-border/60 dark:border-notion-darkBorder/60 hover:bg-notion-hover/60 dark:hover:bg-zinc-800/70'
                        }">
                        <div class="flex items-center justify-between w-full">
                            <span class="text-xs font-semibold ${
                                isToday
                                    ? 'w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center text-[11px]'
                                    : 'text-notion-text dark:text-notion-darkText'
                            }">${day}</span>
                            <div class="flex items-center gap-0.5">${dotsHtml}</div>
                        </div>
                        ${firstEventPill}
                    </button>
                `;
            }

            const selectedEvents = eventsMap[selectedDate] || [];
            const selectedEventsHtml = selectedEvents.length === 0
                ? `<div class="text-xs text-notion-muted italic py-1">No events scheduled for ${formatDisplayDate(selectedDate)}.</div>`
                : selectedEvents.map(ev => {
                    const c = EVENT_COLORS[ev.color] || EVENT_COLORS.blue;
                    return `
                        <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg border text-xs ${c.pill}">
                            <div class="flex items-center gap-2 min-w-0">
                                <span class="w-2 h-2 rounded-full ${c.dot} shrink-0"></span>
                                <span class="font-medium truncate">${escapeHtml(ev.title)}</span>
                            </div>
                            <button type="button" onclick="deleteCalendarEvent('${block.id}', '${selectedDate}', '${ev.id}')" title="Remove event"
                                class="p-0.5 rounded hover:bg-black/10 dark:hover:bg-white/10 shrink-0">
                                <i data-lucide="x" class="w-3 h-3"></i>
                            </button>
                        </div>
                    `;
                }).join('');

            const container = document.createElement('div');
            container.className = 'my-3 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-notion-darkSidebar/70 shadow-sm overflow-hidden';
            container.innerHTML = `
                <div class="px-4 py-3 border-b border-notion-border dark:border-notion-darkBorder bg-notion-sidebar/70 dark:bg-notion-darkSidebar flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2">
                        <i data-lucide="calendar" class="w-4 h-4 text-indigo-600 dark:text-indigo-400"></i>
                        <span class="font-semibold text-sm">${escapeHtml(monthLabel)}</span>
                    </div>
                    <div class="flex items-center gap-1">
                        <button type="button" onclick="prevCalendarMonth('${block.id}')" title="Previous month"
                            class="p-1.5 rounded-md border border-notion-border dark:border-notion-darkBorder hover:bg-notion-hover dark:hover:bg-zinc-800 transition-colors">
                            <i data-lucide="chevron-left" class="w-3.5 h-3.5"></i>
                        </button>
                        <button type="button" onclick="resetCalendarToday('${block.id}')"
                            class="px-2.5 py-1 text-xs font-medium rounded-md border border-notion-border dark:border-notion-darkBorder hover:bg-notion-hover dark:hover:bg-zinc-800 transition-colors">
                            Today
                        </button>
                        <button type="button" onclick="nextCalendarMonth('${block.id}')" title="Next month"
                            class="p-1.5 rounded-md border border-notion-border dark:border-notion-darkBorder hover:bg-notion-hover dark:hover:bg-zinc-800 transition-colors">
                            <i data-lucide="chevron-right" class="w-3.5 h-3.5"></i>
                        </button>
                    </div>
                </div>

                <div class="p-3">
                    <div class="grid grid-cols-7 gap-1 mb-1.5 text-center text-[11px] font-semibold text-notion-muted">
                        ${weekdays.map(w => `<div>${w}</div>`).join('')}
                    </div>
                    <div class="grid grid-cols-7 gap-1">
                        ${cellsHtml}
                    </div>
                </div>

                <div class="px-4 py-3 border-t border-notion-border dark:border-notion-darkBorder bg-notion-sidebar/50 dark:bg-zinc-900/40 space-y-2.5">
                    <div class="flex items-center justify-between">
                        <span class="text-xs font-semibold text-notion-text dark:text-notion-darkText">${escapeHtml(formatDisplayDate(selectedDate))}</span>
                        <span class="text-[11px] text-notion-muted">${selectedEvents.length} ${selectedEvents.length === 1 ? 'event' : 'events'}</span>
                    </div>
                    <div class="space-y-1.5">
                        ${selectedEventsHtml}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 pt-1">
                        <input id="cal-event-input-${block.id}" type="text" placeholder="Add event on this day..."
                            onkeydown="if(event.key==='Enter'){ event.preventDefault(); addCalendarEvent('${block.id}'); }"
                            class="flex-1 min-w-[160px] px-2.5 py-1.5 text-xs rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                        <div class="flex items-center gap-1">
                            ${Object.entries(EVENT_COLORS).map(([key, c]) => `
                                <button type="button" onclick="setCalendarEventColor('${block.id}', '${key}')" title="${c.label}"
                                    class="w-4 h-4 rounded-full ${c.dot} ${activeColor === key ? 'ring-2 ring-offset-1 ring-zinc-500 dark:ring-offset-zinc-900 scale-110' : 'opacity-65 hover:opacity-100'}"></button>
                            `).join('')}
                        </div>
                        <button type="button" onclick="addCalendarEvent('${block.id}')"
                            class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors">
                            Add
                        </button>
                    </div>
                </div>
            `;
            return container;
        }

        function prevCalendarMonth(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            if (block.viewMonth === 0) {
                block.viewMonth = 11;
                block.viewYear -= 1;
            } else {
                block.viewMonth -= 1;
            }
            touchPage(page);
            renderBlocks();
        }

        function nextCalendarMonth(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            if (block.viewMonth === 11) {
                block.viewMonth = 0;
                block.viewYear += 1;
            } else {
                block.viewMonth += 1;
            }
            touchPage(page);
            renderBlocks();
        }

        function resetCalendarToday(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            const now = new Date();
            block.viewYear = now.getFullYear();
            block.viewMonth = now.getMonth();
            block.selectedDate = toDateKey(now);
            touchPage(page);
            renderBlocks();
        }

        function selectCalendarDate(blockId, dateKey) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.selectedDate = dateKey;
            touchPage(page);
            renderBlocks();
        }

        function setCalendarEventColor(blockId, colorKey) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.draftColor = colorKey;
            renderBlocks();
        }

        function addCalendarEvent(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            const input = document.getElementById(`cal-event-input-${blockId}`);
            if (!block || !input) return;

            const title = input.value.trim();
            if (!title) return;

            const dateKey = block.selectedDate || toDateKey(new Date());
            if (!block.events) block.events = {};
            if (!block.events[dateKey]) block.events[dateKey] = [];
            block.events[dateKey].push({
                id: uid(),
                title,
                color: block.draftColor || 'blue'
            });
            touchPage(page);
            renderBlocks();
        }

        function deleteCalendarEvent(blockId, dateKey, eventId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block || !block.events?.[dateKey]) return;
            block.events[dateKey] = block.events[dateKey].filter(ev => ev.id !== eventId);
            touchPage(page);
            renderBlocks();
        }

        // =========================================================================
