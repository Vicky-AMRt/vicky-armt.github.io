        // MODULE 8: database-table.js
        // Inline editable database table with dynamic columns, rows, & status pills
        // =========================================================================

        function getStatusPillStyle(statusText) {
            const s = (statusText || '').toLowerCase();
            if (s === 'done' || s === 'completed') {
                return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/60';
            }
            if (s === 'in progress' || s === 'active') {
                return 'bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border-amber-200 dark:border-amber-800/60';
            }
            if (s === 'blocked') {
                return 'bg-rose-100 text-rose-800 dark:bg-rose-950/80 dark:text-rose-300 border-rose-200 dark:border-rose-800/60';
            }
            return 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700';
        }

        function buildDatabaseTableElement(block) {
            const cols = block.columns || ['Name', 'Status'];
            const rows = block.rows || [];

            const container = document.createElement('div');
            container.className = 'my-3 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-notion-darkSidebar/60 shadow-sm overflow-hidden';

            const headerCellsHtml = cols.map((col, colIdx) => `
                <th class="group/th px-3 py-2 text-left text-xs font-semibold text-notion-muted dark:text-notion-darkMuted bg-notion-sidebar dark:bg-notion-darkSidebar border-b border-r last:border-r-0 border-notion-border dark:border-notion-darkBorder min-w-[130px]">
                    <div class="flex items-center justify-between gap-1">
                        <span contenteditable="true" onblur="updateDatabaseColumn('${block.id}', ${colIdx}, this.innerText)" class="outline-none flex-1">${escapeHtml(col)}</span>
                        ${cols.length > 1 ? `
                            <button type="button" onclick="deleteDatabaseColumn('${block.id}', ${colIdx})" title="Remove column"
                                class="opacity-0 group-hover/th:opacity-100 p-0.5 rounded hover:bg-red-500/10 text-notion-muted hover:text-red-500 transition-opacity">
                                <i data-lucide="x" class="w-3 h-3"></i>
                            </button>
                        ` : ''}
                    </div>
                </th>
            `).join('');

            const rowsHtml = rows.map(row => {
                const cellsHtml = cols.map((col, colIdx) => {
                    const val = row.cells[colIdx] || '';
                    const isStatusCol = col.toLowerCase().includes('status');
                    if (isStatusCol) {
                        const pillStyle = getStatusPillStyle(val);
                        return `
                            <td class="px-3 py-2 border-b border-r last:border-r-0 border-notion-border/70 dark:border-notion-darkBorder/70">
                                <button type="button" onclick="cycleDatabaseStatus('${block.id}', '${row.id}', ${colIdx})" title="Click to cycle status"
                                    class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold border transition-transform active:scale-95 ${pillStyle}">
                                    ${escapeHtml(val || 'Not Started')}
                                </button>
                            </td>
                        `;
                    }
                    return `
                        <td class="px-3 py-2 text-xs border-b border-r last:border-r-0 border-notion-border/70 dark:border-notion-darkBorder/70">
                            <div contenteditable="true" data-placeholder="Empty" onblur="updateDatabaseCell('${block.id}', '${row.id}', ${colIdx}, this.innerText)"
                                class="outline-none min-h-[1.25rem]">${escapeHtml(val)}</div>
                        </td>
                    `;
                }).join('');

                return `
                    <tr class="group/tr hover:bg-notion-hover/30 dark:hover:bg-notion-darkHover/30 transition-colors">
                        ${cellsHtml}
                        <td class="w-8 px-1.5 py-2 border-b border-notion-border/70 dark:border-notion-darkBorder/70 text-center">
                            <button type="button" onclick="deleteDatabaseRow('${block.id}', '${row.id}')" title="Delete row"
                                class="opacity-0 group-hover/tr:opacity-100 p-1 rounded hover:bg-red-500/10 text-notion-muted hover:text-red-500 transition-opacity">
                                <i data-lucide="trash-2" class="w-3 h-3"></i>
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');

            container.innerHTML = `
                <div class="overflow-x-auto">
                    <table class="w-full border-collapse">
                        <thead>
                            <tr>
                                ${headerCellsHtml}
                                <th class="w-8 bg-notion-sidebar dark:bg-notion-darkSidebar border-b border-notion-border dark:border-notion-darkBorder"></th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                </div>
                <div class="px-3 py-2 bg-notion-sidebar/50 dark:bg-notion-darkSidebar/50 flex items-center justify-between text-xs text-notion-muted select-none">
                    <button type="button" onclick="addDatabaseRow('${block.id}')" class="flex items-center gap-1 px-2 py-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover hover:text-notion-text dark:hover:text-notion-darkText transition-colors">
                        <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                        <span>New Row</span>
                    </button>
                    <button type="button" onclick="addDatabaseColumn('${block.id}')" class="flex items-center gap-1 px-2 py-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover hover:text-notion-text dark:hover:text-notion-darkText transition-colors">
                        <i data-lucide="columns" class="w-3.5 h-3.5"></i>
                        <span>Add Column</span>
                    </button>
                </div>
            `;
            return container;
        }

        function updateDatabaseColumn(blockId, colIdx, newVal) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.columns[colIdx] = newVal.trim() || `Column ${colIdx + 1}`;
            touchPage(page);
            renderBlocks();
        }

        function addDatabaseColumn(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.columns.push(`Field ${block.columns.length + 1}`);
            block.rows.forEach(r => r.cells.push(''));
            touchPage(page);
            renderBlocks();
        }

        function deleteDatabaseColumn(blockId, colIdx) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block || block.columns.length <= 1) return;
            block.columns.splice(colIdx, 1);
            block.rows.forEach(r => r.cells.splice(colIdx, 1));
            touchPage(page);
            renderBlocks();
        }

        function updateDatabaseCell(blockId, rowId, colIdx, newVal) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            const row = block?.rows.find(r => r.id === rowId);
            if (!row) return;
            row.cells[colIdx] = newVal.trim();
            touchPage(page);
        }

        function cycleDatabaseStatus(blockId, rowId, colIdx) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            const row = block?.rows.find(r => r.id === rowId);
            if (!row) return;
            const current = row.cells[colIdx] || STATUS_CYCLE[0];
            const idx = STATUS_CYCLE.findIndex(s => s.toLowerCase() === current.toLowerCase());
            row.cells[colIdx] = STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length];
            touchPage(page);
            renderBlocks();
        }

        function addDatabaseRow(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            const newCells = block.columns.map(col => col.toLowerCase().includes('status') ? 'Not Started' : '');
            block.rows.push({ id: uid(), cells: newCells });
            touchPage(page);
            renderBlocks();
        }

        function deleteDatabaseRow(blockId, rowId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.rows = block.rows.filter(r => r.id !== rowId);
            touchPage(page);
            renderBlocks();
        }

        // =========================================================================
