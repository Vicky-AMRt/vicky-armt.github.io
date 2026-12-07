        // MODULE 2: checks-todos.js
        // To-do checkbox state toggling & cross-page task extraction
        // =========================================================================

        function toggleTodoCheck(blockId, checked) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.checked = checked;
            touchPage(page);
            renderBlocks();
        }

        function getPageTaskSummary(page, includeDbTasks = true) {
            if (!page || !Array.isArray(page.blocks)) {
                return { completed: 0, total: 0, todoCount: 0, dbRowCount: 0 };
            }
            let completed = 0;
            let total = 0;
            let todoCount = 0;
            let dbRowCount = 0;

            page.blocks.forEach(b => {
                if (b.type === 'todo') {
                    todoCount++;
                    total++;
                    if (b.checked) completed++;
                } else if (includeDbTasks && b.type === 'database' && Array.isArray(b.rows)) {
                    const cols = b.columns || [];
                    const statusColIdx = cols.findIndex(c => c.toLowerCase().includes('status'));
                    b.rows.forEach(row => {
                        dbRowCount++;
                        total++;
                        const statusVal = statusColIdx >= 0 ? (row.cells[statusColIdx] || '') : '';
                        if (['done', 'completed'].includes(statusVal.trim().toLowerCase())) {
                            completed++;
                        }
                    });
                }
            });

            return { completed, total, todoCount, dbRowCount };
        }

        function getAvailableTasksForProgress(activePage) {
            const tasks = [];
            if (!activePage) return tasks;

            const collectFromPage = (page, isCurrentPage) => {
                (page.blocks || []).forEach(b => {
                    if (b.type === 'todo') {
                        const label = stripHtmlText(b.content).trim() || 'Untitled task';
                        tasks.push({
                            key: `todo:${b.id}`,
                            kind: 'todo',
                            label,
                            completed: Boolean(b.checked),
                            isCurrentPage,
                            sourceLabel: isCurrentPage ? 'This page' : `${page.icon || '📄'} ${page.title || 'Untitled'}`
                        });
                    } else if (b.type === 'database' && Array.isArray(b.rows)) {
                        const cols = b.columns || [];
                        const statusColIdx = cols.findIndex(c => c.toLowerCase().includes('status'));
                        b.rows.forEach((row, rIdx) => {
                            const statusVal = statusColIdx >= 0 ? (row.cells[statusColIdx] || '') : '';
                            const isDone = ['done', 'completed'].includes(statusVal.trim().toLowerCase());
                            const titleCell = (row.cells || []).find((_, idx) => idx !== statusColIdx && (row.cells[idx] || '').trim());
                            const label = (titleCell || `Row ${rIdx + 1}`).trim();
                            tasks.push({
                                key: `db:${b.id}:${row.id}`,
                                kind: 'database',
                                label,
                                completed: isDone,
                                statusText: statusVal || 'Not Started',
                                isCurrentPage,
                                sourceLabel: isCurrentPage ? 'Table row' : `${page.icon || '📄'} ${page.title || 'Untitled'} (Table)`
                            });
                        });
                    }
                });
            };

            collectFromPage(activePage, true);
            (workspaceState.pages || []).forEach(p => {
                if (p.id !== activePage.id) collectFromPage(p, false);
            });

            return tasks;
        }

        // =========================================================================
