        // MODULE 9: editor-ui.js
        // Sidebar page tree, page header customization, block editor, & Markdown export
        // =========================================================================

        const FALLBACK_ICON_PATHS = {
            'copy': '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
            'chevrons-left': '<path d="m11 17-5-5 5-5"/><path d="m18 17-5-5 5-5"/>',
            'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
            'plus': '<path d="M5 12h14"/><path d="M12 5v14"/>',
            'plus-circle': '<circle cx="12" cy="12" r="10"/><path d="M8 12h8"/><path d="M12 8v8"/>',
            'hard-drive-download': '<path d="M12 2v8"/><path d="m16 6-4 4-4-4"/><rect width="20" height="8" x="2" y="14" rx="2"/>',
            'hard-drive-upload': '<path d="m16 6-4-4-4 4"/><path d="M12 2v8"/><rect width="20" height="8" x="2" y="14" rx="2"/>',
            'moon': '<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>',
            'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/>',
            'menu': '<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>',
            'database-backup': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
            'chevron-down': '<path d="m6 9 6 6 6-6"/>',
            'chevron-right': '<path d="m9 18 6-6-6-6"/>',
            'chevron-left': '<path d="m15 18-6-6 6-6"/>',
            'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/>',
            'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/>',
            'smile': '<circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" x2="9.01" y1="9" y2="9"/><line x1="15" x2="15.01" y1="9" y2="9"/>',
            'image': '<rect width="18" height="18" x="3" y="3" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>',
            'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
            'trash-2': '<path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/>',
            'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
            'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
            'check-circle-2': '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>',
            'alert-circle': '<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>',
            'calendar': '<rect width="18" height="18" x="3" y="4" rx="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/>',
            'bookmark': '<path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z"/>',
            'play-circle': '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
            'timer': '<line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/>',
            'calendar-clock': '<path d="M21 7.5V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h3.5"/><circle cx="16" cy="16" r="6"/>',
            'sliders-horizontal': '<line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/>',
            'globe': '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>',
            'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
            'columns': '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M12 3v18"/>',
            'link-2': '<path d="M9 17H7A5 5 0 0 1 7 7h2"/><path d="M15 7h2a5 5 0 1 1 0 10h-2"/><line x1="8" x2="16" y1="12" y2="12"/>',
            'check-square': '<polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
            'align-left': '<line x1="21" x2="3" y1="6" y2="6"/><line x1="15" x2="3" y1="12" y2="12"/><line x1="17" x2="3" y1="18" y2="18"/>',
            'heading-1': '<path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="m17 12 3-2v8"/>',
            'heading-2': '<path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M21 18h-4c0-4 4-3 4-6 0-1.5-2-2.5-4-1"/>',
            'heading-3': '<path d="M4 12h8"/><path d="M4 18V6"/><path d="M12 18V6"/><path d="M17.5 10.5c1.7-1 3.5 0 3.5 1.5a2 2 0 0 1-2 2"/><path d="M17 17.5c2 1.5 4 .3 4-1.5a2 2 0 0 0-2-2"/>',
            'list': '<line x1="8" x2="21" y1="6" y2="6"/><line x1="8" x2="21" y1="12" y2="12"/><line x1="8" x2="21" y1="18" y2="18"/><line x1="3" x2="3.01" y1="6" y2="6"/><line x1="3" x2="3.01" y1="12" y2="12"/><line x1="3" x2="3.01" y1="18" y2="18"/>',
            'list-ordered': '<line x1="10" x2="21" y1="6" y2="6"/><line x1="10" x2="21" y1="12" y2="12"/><line x1="10" x2="21" y1="18" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/>',
            'sparkles': '<path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/>',
            'quote': '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>',
            'code-2': '<path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/>',
            'minus': '<path d="M5 12h14"/>',
            'table-2': '<path d="M9 3H5a2 2 0 0 0-2 2v4m6-6h10a2 2 0 0 1 2 2v4M9 3v18m0 0h10a2 2 0 0 0 2-2V9M9 21H5a2 2 0 0 1-2-2V9m0 0h18"/>',
            'file-json': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>'
        };

        function refreshIcons() {
            if (window.lucide && typeof window.lucide.createIcons === 'function') {
                try {
                    window.lucide.createIcons();
                    return;
                } catch (e) {
                    console.warn('Lucide icon render fallback triggered:', e);
                }
            }
            document.querySelectorAll('i[data-lucide]').forEach(el => {
                const name = el.getAttribute('data-lucide');
                const cls = el.getAttribute('class') || 'w-4 h-4';
                const path = FALLBACK_ICON_PATHS[name] || '<circle cx="12" cy="12" r="8"/>';
                const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
                svg.setAttribute('viewBox', '0 0 24 24');
                svg.setAttribute('fill', 'none');
                svg.setAttribute('stroke', 'currentColor');
                svg.setAttribute('stroke-width', '2');
                svg.setAttribute('stroke-linecap', 'round');
                svg.setAttribute('stroke-linejoin', 'round');
                svg.setAttribute('class', cls);
                svg.innerHTML = path;
                el.replaceWith(svg);
            });
        }

        function applyTheme() {
            const isDark = workspaceState.theme === 'dark';
            document.documentElement.classList.toggle('dark', isDark);
            const iconEl = document.getElementById('theme-icon');
            const labelEl = document.getElementById('theme-label');
            if (iconEl) iconEl.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
            if (labelEl) labelEl.textContent = isDark ? 'Light Mode' : 'Dark Mode';
            refreshIcons();
        }

        function toggleTheme() {
            workspaceState.theme = workspaceState.theme === 'dark' ? 'light' : 'dark';
            applyTheme();
            saveState();
        }

        function toggleSidebar(open) {
            workspaceState.sidebarOpen = open;
            const sidebar = document.getElementById('sidebar');
            const backdrop = document.getElementById('sidebar-backdrop');
            const openBtn = document.getElementById('open-sidebar-btn');

            if (open) {
                sidebar.classList.remove('-translate-x-full', 'md:hidden');
                backdrop.classList.remove('hidden');
                if (window.innerWidth >= 768) backdrop.classList.add('hidden');
                openBtn.classList.add('hidden');
            } else {
                sidebar.classList.add('-translate-x-full', 'md:hidden');
                backdrop.classList.add('hidden');
                openBtn.classList.remove('hidden');
            }
            saveState();
        }

        function getActivePage() {
            let page = workspaceState.pages.find(p => p.id === workspaceState.activePageId);
            if (!page && workspaceState.pages.length > 0) {
                page = workspaceState.pages[0];
                workspaceState.activePageId = page.id;
            }
            return page || null;
        }

        function selectPage(pageId) {
            workspaceState.activePageId = pageId;
            if (window.innerWidth < 768) {
                toggleSidebar(false);
            }
            saveState();
            renderAll();
        }

        function togglePageExpand(e, pageId) {
            e.stopPropagation();
            if (!workspaceState.expandedPages) workspaceState.expandedPages = {};
            const cur = workspaceState.expandedPages[pageId];
            workspaceState.expandedPages[pageId] = cur === false ? true : false;
            saveState();
            renderSidebar();
        }

        function createNewPage(parentId = null) {
            const newPage = {
                id: uid(),
                parentId: parentId || null,
                title: 'Untitled',
                icon: '📄',
                cover: null,
                updatedAt: Date.now(),
                blocks: [createBlockObject('text')]
            };
            workspaceState.pages.push(newPage);
            if (parentId) {
                if (!workspaceState.expandedPages) workspaceState.expandedPages = {};
                workspaceState.expandedPages[parentId] = true;
            }
            workspaceState.activePageId = newPage.id;
            saveState();
            renderAll();

            setTimeout(() => {
                const titleEl = document.getElementById('page-title-input');
                if (titleEl) {
                    titleEl.focus();
                    const range = document.createRange();
                    range.selectNodeContents(titleEl);
                    const sel = window.getSelection();
                    sel.removeAllRanges();
                    sel.addRange(range);
                }
            }, 30);
        }

        function duplicatePage(e, pageId) {
            e.stopPropagation();
            const source = workspaceState.pages.find(p => p.id === pageId);
            if (!source) return;

            const blockIdMap = new Map();
            (source.blocks || []).forEach(b => {
                if (b && b.id) blockIdMap.set(b.id, uid());
            });

            const copy = JSON.parse(JSON.stringify(source));
            copy.id = uid();
            copy.title = `${source.title || 'Untitled'} (Copy)`;
            copy.updatedAt = Date.now();
            copy.blocks = (copy.blocks || []).map(b => {
                const next = { ...b, id: blockIdMap.get(b.id) || uid() };
                if (Array.isArray(next.linkedTaskIds)) {
                    next.linkedTaskIds = next.linkedTaskIds.map(ref => {
                        if (ref.startsWith('todo:')) {
                            const oldId = ref.slice(5);
                            return `todo:${blockIdMap.get(oldId) || oldId}`;
                        }
                        if (ref.startsWith('db:')) {
                            const parts = ref.split(':');
                            return `db:${blockIdMap.get(parts[1]) || parts[1]}:${parts[2] || ''}`;
                        }
                        return ref;
                    });
                }
                return next;
            });

            workspaceState.pages.push(copy);
            workspaceState.activePageId = copy.id;
            saveState();
            renderAll();
            showToast('Page duplicated');
        }

        function deletePage(e, pageId) {
            e.stopPropagation();
            if (workspaceState.pages.length <= 1) {
                showToast('At least one page must remain');
                return;
            }

            const toDelete = new Set([pageId]);
            let added = true;
            while (added) {
                added = false;
                workspaceState.pages.forEach(p => {
                    if (p.parentId && toDelete.has(p.parentId) && !toDelete.has(p.id)) {
                        toDelete.add(p.id);
                        added = true;
                    }
                });
            }

            workspaceState.pages = workspaceState.pages.filter(p => !toDelete.has(p.id));
            if (toDelete.has(workspaceState.activePageId)) {
                workspaceState.activePageId = workspaceState.pages[0].id;
            }
            saveState();
            renderAll();
            showToast('Page deleted');
        }

        function renderSidebar() {
            const treeEl = document.getElementById('page-tree');
            const searchQuery = (document.getElementById('page-search')?.value || '').trim().toLowerCase();
            if (!treeEl) return;

            if (searchQuery) {
                const matches = workspaceState.pages.filter(p => (p.title || 'Untitled').toLowerCase().includes(searchQuery));
                if (matches.length === 0) {
                    treeEl.innerHTML = `<div class="px-3 py-4 text-xs text-notion-muted text-center">No matching pages</div>`;
                    return;
                }
                treeEl.innerHTML = matches.map(p => `
                    <div onclick="selectPage('${p.id}')"
                        class="flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs cursor-pointer transition-colors ${
                            p.id === workspaceState.activePageId
                                ? 'bg-notion-hover dark:bg-notion-darkHover font-semibold text-notion-text dark:text-notion-darkText'
                                : 'text-notion-muted hover:bg-notion-hover/70 dark:hover:bg-notion-darkHover/70 hover:text-notion-text dark:hover:text-notion-darkText'
                        }">
                        <span class="text-sm leading-none">${escapeHtml(p.icon || '📄')}</span>
                        <span class="truncate flex-1">${escapeHtml(p.title || 'Untitled')}</span>
                    </div>
                `).join('');
                return;
            }

            const renderBranch = (parentId, depth = 0) => {
                const children = workspaceState.pages.filter(p => (p.parentId || null) === parentId);
                return children.map(page => {
                    const subPages = workspaceState.pages.filter(p => p.parentId === page.id);
                    const hasKids = subPages.length > 0;
                    const isExpanded = workspaceState.expandedPages?.[page.id] !== false;
                    const isActive = page.id === workspaceState.activePageId;
                    const padLeft = 8 + depth * 14;

                    return `
                        <div>
                            <div onclick="selectPage('${page.id}')" style="padding-left: ${padLeft}px"
                                class="group flex items-center gap-1 pr-1.5 py-1.5 rounded-md text-xs cursor-pointer transition-colors ${
                                    isActive
                                        ? 'bg-notion-hover dark:bg-notion-darkHover font-semibold text-notion-text dark:text-notion-darkText'
                                        : 'text-notion-muted hover:bg-notion-hover/70 dark:hover:bg-notion-darkHover/70 hover:text-notion-text dark:hover:text-notion-darkText'
                                }">
                                <button type="button" onclick="togglePageExpand(event, '${page.id}')"
                                    class="w-4 h-4 flex items-center justify-center rounded hover:bg-black/5 dark:hover:bg-white/10 shrink-0 ${hasKids ? '' : 'opacity-0 pointer-events-none'}">
                                    <i data-lucide="${isExpanded ? 'chevron-down' : 'chevron-right'}" class="w-3 h-3"></i>
                                </button>
                                <span class="text-sm leading-none shrink-0">${escapeHtml(page.icon || '📄')}</span>
                                <span class="truncate flex-1 ml-1">${escapeHtml(page.title || 'Untitled')}</span>
                                <div class="opacity-0 group-hover:opacity-100 flex items-center gap-0.5 shrink-0 transition-opacity">
                                    <button type="button" onclick="event.stopPropagation(); createNewPage('${page.id}')" title="Add sub-page"
                                        class="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText">
                                        <i data-lucide="plus" class="w-3 h-3"></i>
                                    </button>
                                    <button type="button" onclick="duplicatePage(event, '${page.id}')" title="Duplicate page"
                                        class="p-1 rounded hover:bg-black/10 dark:hover:bg-white/10 text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText">
                                        <i data-lucide="copy" class="w-3 h-3"></i>
                                    </button>
                                    <button type="button" onclick="deletePage(event, '${page.id}')" title="Delete page"
                                        class="p-1 rounded hover:bg-red-500/15 text-notion-muted hover:text-red-500">
                                        <i data-lucide="trash-2" class="w-3 h-3"></i>
                                    </button>
                                </div>
                            </div>
                            ${hasKids && isExpanded ? renderBranch(page.id, depth + 1) : ''}
                        </div>
                    `;
                }).join('');
            };

            treeEl.innerHTML = renderBranch(null, 0);
            refreshIcons();
        }

        function renderBreadcrumbs(page) {
            const nav = document.getElementById('breadcrumbs');
            if (!nav || !page) return;

            const trail = [];
            let cur = page;
            const visited = new Set();
            while (cur && !visited.has(cur.id)) {
                visited.add(cur.id);
                trail.unshift(cur);
                cur = cur.parentId ? workspaceState.pages.find(p => p.id === cur.parentId) : null;
            }

            nav.innerHTML = trail.map((item, idx) => {
                const isLast = idx === trail.length - 1;
                return `
                    ${idx > 0 ? '<span class="opacity-40">/</span>' : ''}
                    <button type="button" onclick="selectPage('${item.id}')"
                        class="flex items-center gap-1 px-1.5 py-0.5 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover truncate max-w-[160px] ${
                            isLast ? 'font-medium text-notion-text dark:text-notion-darkText' : ''
                        }">
                        <span>${escapeHtml(item.icon || '📄')}</span>
                        <span class="truncate">${escapeHtml(item.title || 'Untitled')}</span>
                    </button>
                `;
            }).join('');
        }

        function renderPageHeader(page) {
            if (!page) return;

            const coverContainer = document.getElementById('page-cover-container');
            const coverBg = document.getElementById('page-cover-bg');
            const addCoverBtn = document.getElementById('add-cover-btn');

            if (page.cover) {
                coverContainer.classList.remove('hidden');
                coverBg.className = `w-full h-full ${page.cover}`;
                addCoverBtn.classList.add('hidden');
            } else {
                coverContainer.classList.add('hidden');
                addCoverBtn.classList.remove('hidden');
            }

            const iconBtn = document.getElementById('page-icon-btn');
            if (iconBtn) iconBtn.textContent = page.icon || '📄';

            const titleInput = document.getElementById('page-title-input');
            if (titleInput && document.activeElement !== titleInput) {
                titleInput.innerText = page.title === 'Untitled' ? '' : (page.title || '');
            }

            const editedLabel = document.getElementById('last-edited-label');
            if (editedLabel) {
                editedLabel.textContent = `Last edited ${formatRelativeTime(page.updatedAt)}`;
            }
        }

        function toggleCover(show) {
            const page = getActivePage();
            if (!page) return;
            page.cover = show ? COVERS[0] : null;
            touchPage(page);
            renderPageHeader(page);
        }

        function cycleCover() {
            const page = getActivePage();
            if (!page) return;
            const idx = COVERS.indexOf(page.cover);
            page.cover = COVERS[(idx + 1) % COVERS.length];
            touchPage(page);
            renderPageHeader(page);
        }

        function toggleEmojiPicker(e) {
            e.stopPropagation();
            const picker = document.getElementById('emoji-picker');
            const grid = document.getElementById('emoji-grid');
            if (!picker || !grid) return;

            if (picker.classList.contains('hidden')) {
                grid.innerHTML = EMOJIS.map(em => `
                    <button type="button" onclick="selectPageEmoji('${em}')"
                        class="p-1.5 rounded-lg hover:bg-notion-hover dark:hover:bg-zinc-800 transition-colors flex items-center justify-center">
                        ${em}
                    </button>
                `).join('');
                picker.classList.remove('hidden');
            } else {
                picker.classList.add('hidden');
            }
        }

        function selectPageEmoji(emoji) {
            const page = getActivePage();
            if (!page) return;
            page.icon = emoji;
            document.getElementById('emoji-picker')?.classList.add('hidden');
            touchPage(page);
            renderPageHeader(page);
            renderSidebar();
            renderBreadcrumbs(page);
        }

        function handleTitleChange(newTitle) {
            const page = getActivePage();
            if (!page) return;
            page.title = newTitle.replace(/\n/g, ' ').trim() || 'Untitled';
            touchPage(page);
            renderSidebar();
            renderBreadcrumbs(page);
        }

        function handleTitleKeydown(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const page = getActivePage();
                if (!page) return;
                if (page.blocks.length === 0) {
                    page.blocks.push(createBlockObject('text'));
                    renderBlocks();
                }
                focusBlock(page.blocks[0].id, 'start');
            }
        }

        function createEditableContentEl(block, placeholder, extraClasses = '') {
            const div = document.createElement('div');
            div.contentEditable = 'true';
            div.dataset.editableBlockId = block.id;
            div.dataset.placeholder = placeholder;
            div.className = `flex-1 min-w-0 break-words leading-relaxed ${extraClasses}`;
            div.innerHTML = block.content || '';
            div.addEventListener('input', () => handleBlockInput(block.id, div));
            div.addEventListener('keydown', (e) => handleBlockKeydown(e, block.id, div));
            return div;
        }

        function renderBlocks() {
            const container = document.getElementById('blocks-container');
            const page = getActivePage();
            if (!container || !page) return;

            if (!Array.isArray(page.blocks) || page.blocks.length === 0) {
                page.blocks = [createBlockObject('text')];
            }

            // Rebuilding the canvas briefly collapses its height; remember the scroll position so the page doesn't jump.
            const scroller = document.getElementById('editor-scroll-container');
            const savedScrollTop = scroller ? scroller.scrollTop : 0;

            container.innerHTML = '';
            container.classList.remove('space-y-2');
            container.style.display = 'grid';
            container.style.gridTemplateColumns = 'repeat(12, minmax(0, 1fr))';
            container.style.columnGap = '1rem';
            container.style.rowGap = '0.5rem';
            container.style.position = 'relative';
            container.style.minHeight = '0px';
            let numberedIndex = 0;

            page.blocks.forEach((block, idx) => {
                if (block.type === 'numbered') numberedIndex++;
                else numberedIndex = 0;

                const row = document.createElement('div');
                row.dataset.blockId = block.id;
                row.dataset.blockType = block.type;
                row.className = 'group/block relative flex items-start gap-1.5 rounded-lg transition-colors min-w-0';
                applyBlockCanvasPlacement(row, block);

                const gutter = document.createElement('div');
                gutter.className = 'block-gutter opacity-0 group-hover/block:opacity-100 focus-within:opacity-100 flex flex-col items-center gap-0.5 pt-1 select-none shrink-0 transition-opacity';
                gutter.innerHTML = `
                    <button type="button" onpointerdown="startFreeBlockDrag(event, '${block.id}')" title="Drag to position block"
                        class="p-1 rounded cursor-grab active:cursor-grabbing hover:bg-notion-hover dark:hover:bg-notion-darkHover text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText">
                        <i data-lucide="grip-vertical" class="w-3.5 h-3.5"></i>
                    </button>
                    <button type="button" onclick="insertBlockAfter('${block.id}', 'text')" title="Add block below"
                        class="p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText">
                        <i data-lucide="plus" class="w-3.5 h-3.5"></i>
                    </button>
                    <button type="button" onclick="moveBlock('${block.id}', -1)" ${idx === 0 ? 'disabled' : ''} title="Move up"
                        class="p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText disabled:opacity-30">
                        <i data-lucide="arrow-up" class="w-3 h-3"></i>
                    </button>
                    <button type="button" onclick="moveBlock('${block.id}', 1)" ${idx === page.blocks.length - 1 ? 'disabled' : ''} title="Move down"
                        class="p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText disabled:opacity-30">
                        <i data-lucide="arrow-down" class="w-3 h-3"></i>
                    </button>
                `;

                const contentWrap = document.createElement('div');
                contentWrap.className = 'block-content flex-1 min-w-0';

                switch (block.type) {
                    case 'h1':
                        contentWrap.appendChild(createEditableContentEl(block, 'Heading 1', 'text-2xl sm:text-3xl font-bold tracking-tight pt-3 pb-1'));
                        break;
                    case 'h2':
                        contentWrap.appendChild(createEditableContentEl(block, 'Heading 2', 'text-xl sm:text-2xl font-semibold tracking-tight pt-2.5 pb-0.5'));
                        break;
                    case 'h3':
                        contentWrap.appendChild(createEditableContentEl(block, 'Heading 3', 'text-lg font-semibold pt-2'));
                        break;
                    case 'todo': {
                        const todoRow = document.createElement('div');
                        todoRow.className = 'flex items-start gap-2.5 py-0.5';
                        const cb = document.createElement('input');
                        cb.type = 'checkbox';
                        cb.checked = Boolean(block.checked);
                        cb.className = 'mt-1.5 w-4 h-4 rounded accent-indigo-600 cursor-pointer shrink-0';
                        cb.addEventListener('change', () => toggleTodoCheck(block.id, cb.checked));
                        const textEl = createEditableContentEl(
                            block,
                            'To-do item',
                            `text-sm sm:text-[15px] ${block.checked ? 'line-through text-notion-muted dark:text-notion-darkMuted' : ''}`
                        );
                        todoRow.append(cb, textEl);
                        contentWrap.appendChild(todoRow);
                        break;
                    }
                    case 'bullet': {
                        const bulletRow = document.createElement('div');
                        bulletRow.className = 'flex items-start gap-2.5 py-0.5';
                        bulletRow.innerHTML = `<span class="mt-2 w-1.5 h-1.5 rounded-full bg-notion-text dark:bg-notion-darkText shrink-0"></span>`;
                        bulletRow.appendChild(createEditableContentEl(block, 'List item', 'text-sm sm:text-[15px]'));
                        contentWrap.appendChild(bulletRow);
                        break;
                    }
                    case 'numbered': {
                        const numRow = document.createElement('div');
                        numRow.className = 'flex items-start gap-2 py-0.5';
                        numRow.innerHTML = `<span class="text-sm sm:text-[15px] font-medium text-notion-muted min-w-[1.25rem] select-none">${numberedIndex}.</span>`;
                        numRow.appendChild(createEditableContentEl(block, 'List item', 'text-sm sm:text-[15px]'));
                        contentWrap.appendChild(numRow);
                        break;
                    }
                    case 'callout': {
                        const box = document.createElement('div');
                        box.className = 'my-1.5 p-3.5 rounded-xl bg-notion-sidebar dark:bg-notion-darkSidebar border border-notion-border dark:border-notion-darkBorder flex items-start gap-3';
                        const iconBtn = document.createElement('button');
                        iconBtn.type = 'button';
                        iconBtn.textContent = block.icon || '💡';
                        iconBtn.title = 'Click to change callout icon';
                        iconBtn.className = 'text-xl leading-none hover:scale-110 transition-transform select-none shrink-0 pt-0.5';
                        iconBtn.onclick = () => cycleCalloutIcon(block.id);
                        box.append(iconBtn, createEditableContentEl(block, 'Write a callout note...', 'text-sm'));
                        contentWrap.appendChild(box);
                        break;
                    }
                    case 'quote': {
                        const quoteBox = document.createElement('div');
                        quoteBox.className = 'my-1.5 pl-4 py-1 border-l-[3px] border-notion-text dark:border-notion-darkText italic text-notion-text/90 dark:text-notion-darkText/90';
                        quoteBox.appendChild(createEditableContentEl(block, 'Empty quote', 'text-sm sm:text-[15px]'));
                        contentWrap.appendChild(quoteBox);
                        break;
                    }
                    case 'code': {
                        const codeWrap = document.createElement('div');
                        codeWrap.className = 'my-2 rounded-xl bg-zinc-900 text-zinc-100 border border-zinc-800 overflow-hidden';
                        codeWrap.innerHTML = `
                            <div class="px-3.5 py-1.5 bg-zinc-950/70 border-b border-zinc-800 flex items-center justify-between text-[11px] text-zinc-400">
                                <span class="font-mono">Code Snippet</span>
                                <button type="button" onclick="copyCodeBlock('${block.id}')" class="flex items-center gap-1 hover:text-white transition-colors">
                                    <i data-lucide="copy" class="w-3 h-3"></i>
                                    <span>Copy</span>
                                </button>
                            </div>
                        `;
                        const pre = createEditableContentEl(block, '// Write or paste code here...', 'p-3.5 font-mono text-xs whitespace-pre-wrap text-zinc-100');
                        codeWrap.appendChild(pre);
                        contentWrap.appendChild(codeWrap);
                        break;
                    }
                    case 'divider': {
                        const hrWrap = document.createElement('div');
                        hrWrap.className = 'py-3';
                        hrWrap.innerHTML = `<hr class="border-t border-notion-border dark:border-notion-darkBorder">`;
                        contentWrap.appendChild(hrWrap);
                        break;
                    }
                    case 'database':
                        contentWrap.appendChild(buildDatabaseTableElement(block));
                        break;
                    case 'calendar':
                        contentWrap.appendChild(buildCalendarWidget(block));
                        break;
                    case 'image':
                        contentWrap.appendChild(buildImageWidget(block));
                        break;
                    case 'link':
                        contentWrap.appendChild(buildLinkWidget(block));
                        break;
                    case 'video':
                        contentWrap.appendChild(buildVideoWidget(block));
                        break;
                    case 'countdown':
                        contentWrap.appendChild(buildCountdownWidget(block));
                        break;
                    case 'daycounter':
                        contentWrap.appendChild(buildDayCounterWidget(block));
                        break;
                    case 'progress':
                        contentWrap.appendChild(buildProgressWidget(block));
                        break;
                    case 'text':
                    default:
                        contentWrap.appendChild(createEditableContentEl(block, "Type '/' for commands & widgets...", 'py-0.5 text-sm sm:text-[15px]'));
                        break;
                }

                const rightActions = document.createElement('div');
                rightActions.className = 'block-actions opacity-0 group-hover/block:opacity-100 focus-within:opacity-100 flex items-center gap-0.5 pt-1 select-none shrink-0 transition-opacity';
                rightActions.innerHTML = `
                        <button type="button" onclick="setBlockLayoutWidth('${block.id}', 'full')" title="Full width"
                            class="p-1 rounded ${block.layoutWidth !== 'half' && block.layoutWidth !== 'third' ? 'text-indigo-600 dark:text-indigo-400' : 'text-notion-muted'} hover:bg-notion-hover dark:hover:bg-notion-darkHover">
                            <i data-lucide="rectangle-horizontal" class="w-3 h-3"></i>
                        </button>
                        <button type="button" onclick="setBlockLayoutWidth('${block.id}', 'half')" title="Half width"
                            class="p-1 rounded ${block.layoutWidth === 'half' ? 'text-indigo-600 dark:text-indigo-400' : 'text-notion-muted'} hover:bg-notion-hover dark:hover:bg-notion-darkHover">
                            <i data-lucide="columns-2" class="w-3 h-3"></i>
                        </button>
                        <button type="button" onclick="setBlockLayoutWidth('${block.id}', 'third')" title="One-third width"
                            class="p-1 rounded ${block.layoutWidth === 'third' ? 'text-indigo-600 dark:text-indigo-400' : 'text-notion-muted'} hover:bg-notion-hover dark:hover:bg-notion-darkHover">
                            <i data-lucide="columns-3" class="w-3 h-3"></i>
                        </button>
                        ${(Number.isFinite(block.layoutW) || Number.isFinite(block.layoutH)) ? `
                        <button type="button" onclick="resetBlockSize('${block.id}', 'both')" title="Reset size (auto)"
                            class="p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText">
                            <i data-lucide="minimize-2" class="w-3 h-3"></i>
                        </button>` : ''}
                        <button type="button" onclick="duplicateBlock('${block.id}')" title="Duplicate block"
                            class="p-1 rounded hover:bg-notion-hover dark:hover:bg-notion-darkHover text-notion-muted hover:text-notion-text dark:hover:text-notion-darkText">
                            <i data-lucide="copy" class="w-3 h-3"></i>
                        </button>
                        <button type="button" onclick="deleteBlock('${block.id}')" title="Delete block"
                            class="p-1 rounded hover:bg-red-500/15 text-notion-muted hover:text-red-500">
                            <i data-lucide="trash-2" class="w-3 h-3"></i>
                        </button>
                `;

                row.append(gutter, contentWrap, rightActions);
                if (window.innerWidth >= 768) {
                    [['e', 'ew-resize', 'Drag to change width (double-click to reset)'],
                     ['s', 'ns-resize', 'Drag to change height (double-click to reset)'],
                     ['se', 'nwse-resize', 'Drag to resize (Shift keeps proportions, double-click to reset)']].forEach(([edge, cursor, title]) => {
                        const handle = document.createElement('div');
                        handle.className = `block-resize-handle block-resize-${edge}`;
                        handle.title = title;
                        handle.style.cursor = cursor;
                        handle.addEventListener('pointerdown', (ev) => startBlockResize(ev, block.id, edge));
                        handle.addEventListener('dblclick', (ev) => {
                            ev.preventDefault();
                            ev.stopPropagation();
                            resetBlockSize(block.id, edge === 'e' ? 'w' : edge === 's' ? 'h' : 'both');
                        });
                        row.appendChild(handle);
                    });
                }
                container.appendChild(row);
            });

            updateBlockCanvasExtent(container);
            if (scroller && scroller.scrollTop !== savedScrollTop) scroller.scrollTop = savedScrollTop;
            refreshIcons();
            updateAllCountdowns();
        }

        function createBlockObject(type) {
            const today = new Date();
            if (type === 'database') {
                return {
                    id: uid(),
                    type: 'database',
                    columns: ['Task Name', 'Owner', 'Status', 'Due Date'],
                    rows: [
                        { id: uid(), cells: ['Initial Research', 'Me', 'Done', 'Today'] },
                        { id: uid(), cells: ['Draft Proposal', 'Team', 'In Progress', 'Tomorrow'] }
                    ]
                };
            }
            if (type === 'calendar') {
                const todayKey = toDateKey(today);
                return {
                    id: uid(),
                    type: 'calendar',
                    viewYear: today.getFullYear(),
                    viewMonth: today.getMonth(),
                    selectedDate: todayKey,
                    events: {
                        [todayKey]: [{ id: uid(), title: 'Kickoff Milestone', color: 'blue' }]
                    }
                };
            }
            if (type === 'image') {
                return { id: uid(), type: 'image', url: '', caption: '', width: 'standard', editing: true };
            }
            if (type === 'link') {
                return { id: uid(), type: 'link', url: '', title: '', description: '', tag: '', editing: true };
            }
            if (type === 'video') {
                return { id: uid(), type: 'video', url: '', caption: '', editing: true };
            }
            if (type === 'countdown') {
                return {
                    id: uid(),
                    type: 'countdown',
                    title: 'Upcoming Launch Event',
                    targetDate: formatFutureDatetimeLocal(7, 12, 0),
                    editing: true
                };
            }
            if (type === 'daycounter') {
                return {
                    id: uid(),
                    type: 'daycounter',
                    title: 'Target Milestone',
                    targetDate: addDaysToDateKey(today, 30),
                    mode: 'until',
                    editing: false
                };
            }
            if (type === 'progress') {
                return {
                    id: uid(),
                    type: 'progress',
                    title: 'Selected Pages Progress',
                    mode: 'selected_pages',
                    linkedPageIds: [],
                    includeDbTasks: true,
                    linkedTaskIds: [],
                    current: 0,
                    max: 100,
                    color: 'indigo',
                    editing: true
                };
            }
            if (type === 'callout') {
                return { id: uid(), type: 'callout', icon: '💡', content: '' };
            }
            if (type === 'todo') {
                return { id: uid(), type: 'todo', checked: false, content: '' };
            }
            return { id: uid(), type, content: '' };
        }

        function insertBlockAfter(targetBlockId, type = 'text') {
            const page = getActivePage();
            if (!page) return;
            const idx = page.blocks.findIndex(b => b.id === targetBlockId);
            const newBlock = createBlockObject(type);
            if (idx === -1) {
                page.blocks.push(newBlock);
            } else {
                page.blocks.splice(idx + 1, 0, newBlock);
            }
            touchPage(page);
            renderBlocks();
            focusBlock(newBlock.id, 'start');
        }

        function appendEmptyBlockAtEnd() {
            const page = getActivePage();
            if (!page) return;
            const last = page.blocks[page.blocks.length - 1];
            if (last && last.type === 'text' && !stripHtmlText(last.content).trim()) {
                focusBlock(last.id, 'end');
                return;
            }
            const newBlock = createBlockObject('text');
            page.blocks.push(newBlock);
            touchPage(page);
            renderBlocks();
            focusBlock(newBlock.id, 'start');
        }

        function moveBlock(blockId, direction) {
            const page = getActivePage();
            if (!page) return;
            const idx = page.blocks.findIndex(b => b.id === blockId);
            const targetIdx = idx + direction;
            if (idx < 0 || targetIdx < 0 || targetIdx >= page.blocks.length) return;

            const [moved] = page.blocks.splice(idx, 1);
            page.blocks.splice(targetIdx, 0, moved);
            touchPage(page);
            renderBlocks();
        }

        // ---- Custom block size (free resize) -------------------------------------------------
        const BLOCK_MIN_WIDTH = 40;
        const BLOCK_MIN_HEIGHT = 24;

        function getBlockCustomSize(block) {
            const w = Number(block.layoutW);
            const h = Number(block.layoutH);
            return {
                w: Number.isFinite(w) && w > 0 ? w : null,
                h: Number.isFinite(h) && h > 0 ? h : null
            };
        }

        function getBlockWidthCss(block, canvasWidth) {
            const custom = getBlockCustomSize(block);
            if (custom.w) return `${canvasWidth ? Math.min(custom.w, canvasWidth) : custom.w}px`;
            const span = { full: 12, half: 6, third: 4 }[block.layoutWidth] || 12;
            return span === 12 ? '100%' : `calc((100% - 16px) * ${span / 12})`;
        }

        function applyBlockCanvasPlacement(element, block) {
            const spanByWidth = { full: 12, half: 6, third: 4 };
            const span = spanByWidth[block.layoutWidth] || 12;
            const custom = getBlockCustomSize(block);
            const isFreePositioned = block.layoutPositioned === true && Number.isFinite(block.layoutX) && Number.isFinite(block.layoutY);
            element.style.height = '';
            element.style.justifySelf = '';
            if (window.innerWidth < 768) {
                // Phones keep the stacked, full-width layout; custom sizes only apply on desktop.
                element.style.position = 'relative';
                element.style.left = 'auto';
                element.style.top = 'auto';
                element.style.width = '100%';
                element.style.gridColumn = 'span 12 / span 12';
                element.style.zIndex = '';
            } else if (isFreePositioned) {
                const canvasWidth = element.parentElement?.clientWidth || document.getElementById('blocks-container')?.clientWidth || 0;
                element.style.position = 'absolute';
                element.style.top = `${Math.max(0, block.layoutY)}px`;
                element.style.width = getBlockWidthCss(block, canvasWidth);
                if (custom.h) element.style.height = `${custom.h}px`;
                element.style.gridColumn = 'auto';
                element.style.zIndex = '1';
                const blockWidth = custom.w ? Math.min(custom.w, canvasWidth) : (element.offsetWidth || canvasWidth * span / 12);
                const maxLeft = Math.max(0, canvasWidth - blockWidth);
                element.style.left = `${Math.min(maxLeft, Math.max(0, block.layoutX))}px`;
            } else {
                element.style.position = 'relative';
                element.style.left = 'auto';
                element.style.top = 'auto';
                element.style.width = custom.w ? `${custom.w}px` : 'auto';
                element.style.maxWidth = '100%';
                if (custom.w) element.style.justifySelf = 'start';
                if (custom.h) element.style.height = `${custom.h}px`;
                element.style.gridColumn = `span ${span} / span ${span}`;
                element.style.zIndex = '';
            }
            const sizedOnDesktop = window.innerWidth >= 768 && (custom.w || custom.h);
            element.classList.toggle('block-sized', Boolean(sizedOnDesktop));
            element.classList.toggle('has-custom-h', Boolean(window.innerWidth >= 768 && custom.h));
            element.classList.toggle('has-custom-w', Boolean(window.innerWidth >= 768 && custom.w));
            if (custom.h) element.style.setProperty('--blk-h', `${custom.h}px`);
            else element.style.removeProperty('--blk-h');
        }

        function updateBlockCanvasExtent(container) {
            container.style.minHeight = '0px';
            let requiredHeight = container.scrollHeight;
            if (window.innerWidth >= 768) {
                container.querySelectorAll(':scope > [data-block-id]').forEach(element => {
                    if (element.style.position === 'absolute') {
                        requiredHeight = Math.max(requiredHeight, element.offsetTop + element.offsetHeight + 24);
                    }
                });
            }
            container.style.minHeight = `${requiredHeight}px`;
        }

        function initializeFreeCanvasPositions(page, container) {
            if (window.innerWidth < 768 || page.blocks.every(block => block.layoutPositioned === true)) return;
            const canvasRect = container.getBoundingClientRect();
            const pendingPositions = page.blocks.filter(block => block.layoutPositioned !== true).map(block => {
                const element = container.querySelector(`[data-block-id="${block.id}"]`);
                if (!element) return null;
                const rect = element.getBoundingClientRect();
                return {
                    block,
                    element,
                    left: Math.max(0, rect.left - canvasRect.left + container.scrollLeft),
                    top: Math.max(0, rect.top - canvasRect.top + container.scrollTop)
                };
            }).filter(Boolean);

            pendingPositions.forEach(({ block, element, left, top }) => {
                block.layoutX = left;
                block.layoutY = top;
                block.layoutPositioned = true;
                applyBlockCanvasPlacement(element, block);
            });
            if (pendingPositions.length) touchPage(page);
        }

        function resolveFreeBlockPosition(block, page, container) {
            if (window.innerWidth < 768) return;
            const element = container.querySelector(`[data-block-id="${block.id}"]`);
            if (!element) return;
            const width = element.offsetWidth;
            const height = element.offsetHeight;
            const maxLeft = Math.max(0, container.clientWidth - width);
            const left = Math.min(maxLeft, Math.max(0, Number(block.layoutX) || 0));
            let top = Math.max(0, Number(block.layoutY) || 0);

            for (let attempt = 0; attempt <= page.blocks.length; attempt++) {
                const collision = page.blocks.find(other => {
                    if (other.id === block.id || other.layoutPositioned !== true) return false;
                    const otherElement = container.querySelector(`[data-block-id="${other.id}"]`);
                    if (!otherElement) return false;
                    const otherSpan = { full: 12, half: 6, third: 4 }[other.layoutWidth] || 12;
                    const otherWidth = otherElement.offsetWidth || container.clientWidth * otherSpan / 12;
                    const otherHeight = otherElement.offsetHeight;
                    const otherLeft = Number(other.layoutX) || 0;
                    const otherTop = Number(other.layoutY) || 0;
                    return left < otherLeft + otherWidth + 12 && left + width + 12 > otherLeft &&
                        top < otherTop + otherHeight + 12 && top + height + 12 > otherTop;
                });
                if (!collision) break;
                const otherElement = container.querySelector(`[data-block-id="${collision.id}"]`);
                top = (Number(collision.layoutY) || 0) + otherElement.offsetHeight + 12;
            }

            block.layoutX = left;
            block.layoutY = top;
            element.style.left = `${left}px`;
            element.style.top = `${top}px`;
        }

        function setBlockLayoutWidth(blockId, width) {
            const page = getActivePage();
            const block = page?.blocks.find(item => item.id === blockId);
            if (!block || !['full', 'half', 'third'].includes(width)) return;
            block.layoutWidth = width;
            block.layoutW = null; // choosing a preset replaces any custom pixel width
            renderBlocks();
            resolveFreeBlockPosition(block, page, document.getElementById('blocks-container'));
            updateBlockCanvasExtent(document.getElementById('blocks-container'));
            touchPage(page);
        }

        // After a block is resized, push any block that is now in its way further down (the layout adapts around it).
        function resolveCanvasOverlaps(page, container, pinnedId) {
            if (window.innerWidth < 768 || !page || !container) return false;
            const items = page.blocks.filter(b => b.layoutPositioned === true).map(b => {
                const el = container.querySelector(`[data-block-id="${b.id}"]`);
                return el ? { block: b, el, x: Number(b.layoutX) || 0, y: Number(b.layoutY) || 0, w: el.offsetWidth, h: el.offsetHeight } : null;
            }).filter(Boolean);
            const pinned = items.find(item => item.block.id === pinnedId);
            const placed = pinned ? [pinned] : [];
            const rest = items.filter(item => item !== pinned).sort((a, b) => a.y - b.y || a.x - b.x);
            let changed = false;

            rest.forEach(item => {
                let moved = true;
                for (let guard = 0; moved && guard <= items.length + 2; guard++) {
                    moved = false;
                    for (const other of placed) {
                        const overlaps = item.x < other.x + other.w && item.x + item.w > other.x &&
                            item.y < other.y + other.h && item.y + item.h > other.y;
                        if (overlaps) {
                            item.y = other.y + other.h + 8;
                            moved = true;
                        }
                    }
                }
                placed.push(item);
                if (Math.round(item.y) !== Math.round(Number(item.block.layoutY) || 0)) {
                    item.block.layoutY = Math.round(item.y);
                    item.el.style.top = `${item.block.layoutY}px`;
                    changed = true;
                }
            });
            if (changed) updateBlockCanvasExtent(container);
            return changed;
        }

        // ---- Free resize of any block (width and/or height) -----------------------------------
        let blockResizeState = null;

        function startBlockResize(event, blockId, edge) {
            if (event.button !== 0 || window.innerWidth < 768) return;
            event.preventDefault();
            event.stopPropagation();
            const page = getActivePage();
            const canvas = document.getElementById('blocks-container');
            if (!page || !canvas) return;
            initializeFreeCanvasPositions(page, canvas);
            const block = page.blocks.find(item => item.id === blockId);
            const element = canvas.querySelector(`[data-block-id="${blockId}"]`);
            if (!block || !element) return;

            const badge = document.createElement('div');
            badge.className = 'block-size-badge';
            element.appendChild(badge);
            element.style.zIndex = '3';
            element.classList.add('block-resizing');
            try { event.target.setPointerCapture(event.pointerId); } catch { /* not critical */ }

            blockResizeState = {
                blockId, pageId: page.id, edge, canvas, element, badge,
                pointerId: event.pointerId,
                startX: event.clientX, startY: event.clientY,
                startW: element.offsetWidth, startH: element.offsetHeight,
                left: parseFloat(element.style.left) || 0,
                width: element.offsetWidth, height: element.offsetHeight,
                moved: false
            };
            document.addEventListener('pointermove', moveBlockResize);
            document.addEventListener('pointerup', finishBlockResize, { once: true });
            document.addEventListener('pointercancel', finishBlockResize, { once: true });
        }

        function moveBlockResize(event) {
            const s = blockResizeState;
            if (!s || event.pointerId !== s.pointerId) return;
            const dx = event.clientX - s.startX;
            const dy = event.clientY - s.startY;
            const changesW = s.edge.includes('e');
            const changesH = s.edge.includes('s');
            const maxW = Math.max(BLOCK_MIN_WIDTH, s.canvas.clientWidth - s.left);

            let w = changesW ? s.startW + dx : s.startW;
            let h = changesH ? s.startH + dy : s.startH;
            if (event.shiftKey && changesW && changesH && s.startH > 0) {
                // Keep the original proportions (handy for photos and videos)
                const ratio = s.startW / s.startH;
                if (Math.abs(dx) / s.startW >= Math.abs(dy) / s.startH) h = w / ratio;
                else w = h * ratio;
            }
            w = Math.min(maxW, Math.max(BLOCK_MIN_WIDTH, w));
            h = Math.max(BLOCK_MIN_HEIGHT, h);

            if (changesW) s.element.style.width = `${w}px`;
            if (changesH) {
                s.element.style.height = `${h}px`;
                s.element.style.setProperty('--blk-h', `${h}px`);
            }
            s.element.classList.add('block-sized');
            if (changesW) s.element.classList.add('has-custom-w');
            if (changesH) s.element.classList.add('has-custom-h');
            s.width = w;
            s.height = h;
            s.moved = true;
            s.badge.textContent = `${Math.round(s.element.offsetWidth)} × ${Math.round(s.element.offsetHeight)}`;
            updateBlockCanvasExtent(s.canvas);
        }

        function finishBlockResize(event) {
            const s = blockResizeState;
            if (!s || (event?.pointerId !== undefined && event.pointerId !== s.pointerId)) return;
            document.removeEventListener('pointermove', moveBlockResize);
            blockResizeState = null;
            const page = getActivePage();
            const block = page?.id === s.pageId ? page.blocks.find(item => item.id === s.blockId) : null;
            s.badge.remove();
            s.element.classList.remove('block-resizing');
            if (block && s.moved) {
                // Only lock a dimension that was really dragged (a sideways drag keeps the height automatic)
                if (s.edge.includes('e') && Math.abs(s.width - s.startW) >= 3) block.layoutW = Math.round(s.width);
                if (s.edge.includes('s') && Math.abs(s.height - s.startH) >= 3) block.layoutH = Math.round(s.height);
                renderBlocks();
                resolveCanvasOverlaps(page, s.canvas, block.id);
                touchPage(page);
            } else {
                // A plain click (no drag): change nothing and don't rebuild, so a double-click can still reach the handle.
                s.element.style.zIndex = block?.layoutPositioned === true ? '1' : '';
            }
        }

        function resetBlockSize(blockId, which = 'both') {
            const page = getActivePage();
            const block = page?.blocks.find(item => item.id === blockId);
            if (!block) return;
            if (which === 'w' || which === 'both') block.layoutW = null;
            if (which === 'h' || which === 'both') block.layoutH = null;
            renderBlocks();
            touchPage(page);
        }

        let freeBlockDragState = null;

        function startFreeBlockDrag(event, blockId) {
            if (event.button !== 0 || window.innerWidth < 768) return;
            event.preventDefault();
            event.stopPropagation();
            const page = getActivePage();
            let block = page?.blocks.find(item => item.id === blockId);
            const canvas = document.getElementById('blocks-container');
            if (!page || !block || !canvas) return;
            initializeFreeCanvasPositions(page, canvas);
            block = page.blocks.find(item => item.id === blockId);
            const element = canvas.querySelector(`[data-block-id="${blockId}"]`);
            if (!block || !element) return;

            const canvasRect = canvas.getBoundingClientRect();
            const elementRect = element.getBoundingClientRect();
            const requestedLeft = Number.isFinite(block.layoutX) ? block.layoutX : elementRect.left - canvasRect.left + canvas.scrollLeft;
            const top = Number.isFinite(block.layoutY) ? block.layoutY : elementRect.top - canvasRect.top + canvas.scrollTop;
            element.style.position = 'absolute';
            element.style.top = `${top}px`;
            element.style.width = getBlockWidthCss(block, canvas.clientWidth);
            element.style.gridColumn = 'auto';
            element.style.zIndex = '2';
            const maxLeft = Math.max(0, canvas.clientWidth - element.offsetWidth);
            const left = Math.min(maxLeft, Math.max(0, requestedLeft));
            block.layoutX = left;
            block.layoutY = top;
            element.style.left = `${left}px`;
            element.classList.add('ring-2', 'ring-indigo-400');
            freeBlockDragState = { blockId, pageId: page.id, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, left, top, element, canvas };
            document.addEventListener('pointermove', moveFreeBlockDrag);
            document.addEventListener('pointerup', finishFreeBlockDrag, { once: true });
            document.addEventListener('pointercancel', finishFreeBlockDrag, { once: true });
        }

        function moveFreeBlockDrag(event) {
            const state = freeBlockDragState;
            if (!state || event.pointerId !== state.pointerId) return;
            const maxLeft = Math.max(0, state.canvas.clientWidth - state.element.offsetWidth);
            state.element.style.left = `${Math.min(maxLeft, Math.max(0, state.left + event.clientX - state.startX))}px`;
            state.element.style.top = `${Math.max(0, state.top + event.clientY - state.startY)}px`;
            updateBlockCanvasExtent(state.canvas);
        }

        function finishFreeBlockDrag(event) {
            const state = freeBlockDragState;
            if (!state || (event?.pointerId !== undefined && event.pointerId !== state.pointerId)) return;
            document.removeEventListener('pointermove', moveFreeBlockDrag);
            const page = getActivePage();
            const block = page?.id === state.pageId ? page.blocks.find(item => item.id === state.blockId) : null;
            if (block) {
                block.layoutX = Math.max(0, parseFloat(state.element.style.left) || 0);
                block.layoutY = Math.max(0, parseFloat(state.element.style.top) || 0);
                block.layoutPositioned = true;
                resolveFreeBlockPosition(block, page, state.canvas);
                touchPage(page);
            }
            state.element.classList.remove('ring-2', 'ring-indigo-400');
            freeBlockDragState = null;
            renderBlocks();
        }

        function moveBlockTo(blockId, targetBlockId, after) {
            const page = getActivePage();
            if (!page || blockId === targetBlockId) return;
            const fromIndex = page.blocks.findIndex(block => block.id === blockId);
            const targetIndex = page.blocks.findIndex(block => block.id === targetBlockId);
            if (fromIndex < 0 || targetIndex < 0) return;

            const [movingBlock] = page.blocks.splice(fromIndex, 1);
            const adjustedTarget = page.blocks.findIndex(block => block.id === targetBlockId);
            page.blocks.splice(adjustedTarget + (after ? 1 : 0), 0, movingBlock);
            touchPage(page);
            renderBlocks();
        }

        window.addEventListener('resize', () => {
            const container = document.getElementById('blocks-container');
            container?.querySelectorAll('[data-block-id]').forEach(element => {
                const block = getActivePage()?.blocks.find(item => item.id === element.dataset.blockId);
                if (block) applyBlockCanvasPlacement(element, block);
            });
            if (container) updateBlockCanvasExtent(container);
        });

        function duplicateBlock(blockId) {
            const page = getActivePage();
            if (!page) return;
            const idx = page.blocks.findIndex(b => b.id === blockId);
            if (idx < 0) return;

            const clone = JSON.parse(JSON.stringify(page.blocks[idx]));
            clone.id = uid();
            page.blocks.splice(idx + 1, 0, clone);
            touchPage(page);
            renderBlocks();
            showToast('Block duplicated');
        }

        function deleteBlock(blockId) {
            const page = getActivePage();
            if (!page) return;
            if (page.blocks.length <= 1) {
                page.blocks[0] = createBlockObject('text');
            } else {
                page.blocks = page.blocks.filter(b => b.id !== blockId);
            }
            touchPage(page);
            renderBlocks();
        }

        function cycleCalloutIcon(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            const idx = CALLOUT_ICONS.indexOf(block.icon);
            block.icon = CALLOUT_ICONS[(idx + 1) % CALLOUT_ICONS.length];
            touchPage(page);
            renderBlocks();
        }

        function copyCodeBlock(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            const text = stripHtmlText(block.content);
            const tmp = document.createElement('textarea');
            tmp.value = text;
            document.body.appendChild(tmp);
            tmp.select();
            try {
                document.execCommand('copy');
                showToast('Code copied to clipboard');
            } catch {
                showToast('Unable to copy code');
            }
            document.body.removeChild(tmp);
        }

        function focusBlock(blockId, caretPosition = 'end') {
            setTimeout(() => {
                const el = document.querySelector(`[data-editable-block-id="${blockId}"]`);
                if (!el) return;
                el.focus();
                try {
                    const range = document.createRange();
                    const sel = window.getSelection();
                    range.selectNodeContents(el);
                    range.collapse(caretPosition === 'start');
                    sel.removeAllRanges();
                    sel.addRange(range);
                } catch {
                    // Ignore selection errors on empty elements
                }
            }, 15);
        }

        function handleBlockInput(blockId, editableEl) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            block.content = editableEl.innerHTML;
            touchPage(page);

            const plain = (editableEl.innerText || '').replace(/^\s+/, '');
            if (plain.startsWith('/')) {
                const query = plain.slice(1).trim().toLowerCase();
                openSlashMenu(blockId, editableEl, query);
            } else if (slashMenuState.open && slashMenuState.blockId === blockId) {
                closeSlashMenu();
            }
        }

        function handleBlockKeydown(e, blockId, editableEl) {
            const page = getActivePage();
            if (!page) return;
            const idx = page.blocks.findIndex(b => b.id === blockId);
            const block = page.blocks[idx];
            if (!block) return;

            if (slashMenuState.open && slashMenuState.blockId === blockId) {
                const filtered = getFilteredSlashCommands();
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (filtered.length > 0) {
                        slashMenuState.selectedIndex = (slashMenuState.selectedIndex + 1) % filtered.length;
                        renderSlashMenuItems();
                    }
                    return;
                }
                if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    if (filtered.length > 0) {
                        slashMenuState.selectedIndex = (slashMenuState.selectedIndex - 1 + filtered.length) % filtered.length;
                        renderSlashMenuItems();
                    }
                    return;
                }
                if (e.key === 'Enter') {
                    e.preventDefault();
                    if (filtered.length > 0) {
                        applySlashCommand(filtered[slashMenuState.selectedIndex].type);
                    } else {
                        closeSlashMenu();
                    }
                    return;
                }
                if (e.key === 'Escape') {
                    e.preventDefault();
                    closeSlashMenu();
                    return;
                }
            }

            if (e.key === 'Enter' && !e.shiftKey && block.type !== 'code') {
                e.preventDefault();
                const continueListTypes = ['todo', 'bullet', 'numbered'];
                const nextType = continueListTypes.includes(block.type) && stripHtmlText(block.content).trim()
                    ? block.type
                    : 'text';

                if (continueListTypes.includes(block.type) && !stripHtmlText(block.content).trim()) {
                    block.type = 'text';
                    touchPage(page);
                    renderBlocks();
                    focusBlock(block.id, 'start');
                    return;
                }

                insertBlockAfter(block.id, nextType);
                return;
            }

            const cleanedText = stripHtmlText(block.content).replace(/\u200B/g, '').trim();
            if (e.key === 'Backspace' && cleanedText.length === 0) {
                e.preventDefault();
                closeSlashMenu();
                if (block.type !== 'text') {
                    block.type = 'text';
                    touchPage(page);
                    renderBlocks();
                    focusBlock(block.id, 'start');
                } else if (idx > 0) {
                    const prevBlock = page.blocks[idx - 1];
                    page.blocks.splice(idx, 1);
                    touchPage(page);
                    renderBlocks();
                    focusBlock(prevBlock.id, 'end');
                }
            }
        }

        function openSlashMenu(blockId, anchorEl, query) {
            slashMenuState.open = true;
            slashMenuState.blockId = blockId;
            slashMenuState.filter = query;
            slashMenuState.selectedIndex = 0;

            const menu = document.getElementById('slash-menu');
            const rect = anchorEl.getBoundingClientRect();

            const topPos = Math.min(window.innerHeight - 390, rect.bottom + 6);
            const leftPos = Math.min(window.innerWidth - 330, Math.max(16, rect.left));

            menu.style.top = `${Math.max(16, topPos)}px`;
            menu.style.left = `${leftPos}px`;
            menu.classList.remove('hidden');

            renderSlashMenuItems();
        }

        function closeSlashMenu() {
            slashMenuState.open = false;
            slashMenuState.blockId = null;
            slashMenuState.filter = '';
            document.getElementById('slash-menu')?.classList.add('hidden');
        }

        function getFilteredSlashCommands() {
            const q = slashMenuState.filter;
            if (!q) return BLOCK_TYPES;
            return BLOCK_TYPES.filter(item =>
                item.label.toLowerCase().includes(q) ||
                item.keywords.toLowerCase().includes(q) ||
                item.category.toLowerCase().includes(q)
            );
        }

        function renderSlashMenuItems() {
            const container = document.getElementById('slash-menu-items');
            if (!container) return;
            const items = getFilteredSlashCommands();

            if (items.length === 0) {
                container.innerHTML = `<div class="px-3 py-4 text-xs text-notion-muted text-center">No matching blocks or widgets</div>`;
                return;
            }

            if (slashMenuState.selectedIndex >= items.length) {
                slashMenuState.selectedIndex = 0;
            }

            let html = '';
            let lastCategory = '';

            items.forEach((item, idx) => {
                if (item.category !== lastCategory) {
                    lastCategory = item.category;
                    html += `<div class="px-2.5 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-notion-muted">${escapeHtml(lastCategory)}</div>`;
                }
                const isSelected = idx === slashMenuState.selectedIndex;
                html += `
                    <button type="button" onmousedown="event.preventDefault(); applySlashCommand('${item.type}')"
                        onmouseenter="slashMenuState.selectedIndex = ${idx}; renderSlashMenuItems()"
                        class="w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-left transition-colors ${
                            isSelected ? 'bg-notion-hover dark:bg-notion-darkHover' : ''
                        }">
                        <div class="w-8 h-8 rounded-md border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 flex items-center justify-center shrink-0">
                            <i data-lucide="${item.icon}" class="w-4 h-4 text-notion-text dark:text-notion-darkText"></i>
                        </div>
                        <div class="min-w-0 flex-1">
                            <div class="text-xs font-medium text-notion-text dark:text-notion-darkText">${item.label}</div>
                            <div class="text-[11px] text-notion-muted truncate">${item.desc}</div>
                        </div>
                    </button>
                `;
            });

            container.innerHTML = html;
            refreshIcons();
        }

        function applySlashCommand(newType) {
            const page = getActivePage();
            const blockId = slashMenuState.blockId;
            closeSlashMenu();
            if (!page || !blockId) return;

            const idx = page.blocks.findIndex(b => b.id === blockId);
            if (idx < 0) return;

            const replacement = createBlockObject(newType);
            replacement.id = blockId;
            page.blocks[idx] = replacement;

            const nonEditableTypes = ['divider', 'database', 'calendar', 'image', 'link', 'video', 'countdown', 'daycounter', 'progress'];
            if (nonEditableTypes.includes(newType)) {
                const followUp = createBlockObject('text');
                page.blocks.splice(idx + 1, 0, followUp);
                touchPage(page);
                renderBlocks();
                if (['divider', 'database', 'calendar', 'daycounter'].includes(newType)) {
                    focusBlock(followUp.id, 'start');
                }
            } else {
                touchPage(page);
                renderBlocks();
                focusBlock(replacement.id, 'start');
            }
        }

        function populateWidgetDropdown() {
            const container = document.getElementById('widget-dropdown-items');
            if (!container) return;
            const widgets = BLOCK_TYPES.filter(b => b.category === 'Media & Widgets' || b.type === 'database');
            container.innerHTML = widgets.map(w => `
                <button type="button" onclick="insertWidgetAtEnd('${w.type}')"
                    class="w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left hover:bg-notion-hover dark:hover:bg-notion-darkHover transition-colors">
                    <div class="w-7 h-7 rounded-md border border-notion-border dark:border-notion-darkBorder bg-notion-sidebar dark:bg-zinc-800 flex items-center justify-center shrink-0">
                        <i data-lucide="${w.icon}" class="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400"></i>
                    </div>
                    <div class="min-w-0 flex-1">
                        <div class="text-xs font-medium text-notion-text dark:text-notion-darkText">${w.label}</div>
                        <div class="text-[10px] text-notion-muted truncate">${w.desc}</div>
                    </div>
                </button>
            `).join('');
            refreshIcons();
        }

        function toggleWidgetDropdown(e) {
            e.stopPropagation();
            const menu = document.getElementById('widget-dropdown-menu');
            if (!menu) return;
            if (menu.classList.contains('hidden')) {
                populateWidgetDropdown();
                menu.classList.remove('hidden');
            } else {
                menu.classList.add('hidden');
            }
        }

        function insertWidgetAtEnd(type) {
            document.getElementById('widget-dropdown-menu')?.classList.add('hidden');
            const page = getActivePage();
            if (!page) return;

            const newBlock = createBlockObject(type);
            const last = page.blocks[page.blocks.length - 1];
            if (last && last.type === 'text' && !stripHtmlText(last.content).trim()) {
                page.blocks[page.blocks.length - 1] = newBlock;
            } else {
                page.blocks.push(newBlock);
            }
            page.blocks.push(createBlockObject('text'));
            touchPage(page);
            renderBlocks();

            const scrollEl = document.getElementById('editor-scroll-container');
            if (scrollEl) scrollEl.scrollTo({ top: scrollEl.scrollHeight, behavior: 'smooth' });
            showToast(`Added ${type} widget`);
        }

        function exportMarkdown() {
            const page = getActivePage();
            if (!page) return;

            let mdLines = [`# ${page.icon ? page.icon + ' ' : ''}${page.title || 'Untitled'}`, ''];
            let listCounter = 0;

            page.blocks.forEach(block => {
                if (block.type === 'numbered') listCounter++;
                else listCounter = 0;

                const text = stripHtmlText(block.content);

                switch (block.type) {
                    case 'h1':
                        mdLines.push(`# ${text}`, '');
                        break;
                    case 'h2':
                        mdLines.push(`## ${text}`, '');
                        break;
                    case 'h3':
                        mdLines.push(`### ${text}`, '');
                        break;
                    case 'todo':
                        mdLines.push(`- [${block.checked ? 'x' : ' '}] ${text}`);
                        break;
                    case 'bullet':
                        mdLines.push(`- ${text}`);
                        break;
                    case 'numbered':
                        mdLines.push(`${listCounter}. ${text}`);
                        break;
                    case 'callout':
                        mdLines.push(`> ${block.icon || '💡'} **Note:** ${text}`, '');
                        break;
                    case 'quote':
                        mdLines.push(`> ${text}`, '');
                        break;
                    case 'code':
                        mdLines.push('```', text, '```', '');
                        break;
                    case 'divider':
                        mdLines.push('---', '');
                        break;
                    case 'database': {
                        const cols = block.columns || [];
                        mdLines.push(`| ${cols.join(' | ')} |`);
                        mdLines.push(`| ${cols.map(() => '---').join(' | ')} |`);
                        (block.rows || []).forEach(r => {
                            mdLines.push(`| ${r.cells.join(' | ')} |`);
                        });
                        mdLines.push('');
                        break;
                    }
                    case 'calendar': {
                        mdLines.push(`### 📅 Calendar Events`, '');
                        const evEntries = Object.entries(block.events || {}).filter(([, list]) => list && list.length > 0);
                        if (evEntries.length === 0) {
                            mdLines.push('*No scheduled events*', '');
                        } else {
                            evEntries.sort(([a], [b]) => a.localeCompare(b)).forEach(([dateKey, list]) => {
                                list.forEach(ev => mdLines.push(`- **${dateKey}:** ${ev.title}`));
                            });
                            mdLines.push('');
                        }
                        break;
                    }
                    case 'image':
                        if (block.url && !block.url.startsWith('data:')) {
                            mdLines.push(`![${block.caption || 'Image'}](${block.url})`);
                        } else if (block.url) {
                            mdLines.push(`*[Embedded Local Photo${block.caption ? ': ' + block.caption : ''}]*`);
                        }
                        if (block.caption) mdLines.push(`*${block.caption}*`);
                        mdLines.push('');
                        break;
                    case 'link':
                        if (block.url) {
                            mdLines.push(`- **[${block.title || block.url}](${block.url})**${block.tag ? ` \`${block.tag}\`` : ''}${block.description ? ` — ${block.description}` : ''}`, '');
                        }
                        break;
                    case 'video':
                        if (block.url) {
                            mdLines.push(`🎬 **Video:** [${block.caption || block.url}](${block.url})`, '');
                        }
                        break;
                    case 'progress': {
                        const metrics = computeProgressMetrics(block, page);
                        const pageSuffix = metrics.mode === 'selected_pages' && metrics.trackedPages?.length
                            ? ` across ${metrics.trackedPages.map(p => p.title).join(', ')}`
                            : '';
                        mdLines.push(`📊 **${block.title || 'Progress'}:** ${metrics.pct}% (${metrics.fractionLabel}${pageSuffix})`, '');
                        break;
                    }
                    case 'countdown':
                        mdLines.push(`⏳ **Countdown (${block.title || 'Event'}):** Target ${block.targetDate || ''}`, '');
                        break;
                    case 'daycounter': {
                        const rawDiff = computeDayCounterDiff(block.targetDate || toDateKey(new Date()));
                        const days = block.mode === 'since' ? Math.max(0, -rawDiff) : Math.max(0, rawDiff);
                        mdLines.push(`🗓️ **${block.title || 'Day Counter'}:** ${days} days ${block.mode === 'since' ? 'since' : 'until'} ${block.targetDate || ''}`, '');
                        break;
                    }
                    default:
                        if (text.trim()) mdLines.push(text, '');
                        break;
                }
            });

            const slug = (page.title || 'page').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'page';
            const blob = new Blob([mdLines.join('\n')], { type: 'text/markdown;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${slug}.md`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast(`Exported ${slug}.md`);
        }

        let toastTimer = null;
        function showToast(msg) {
            const toast = document.getElementById('toast');
            const msgEl = document.getElementById('toast-message');
            if (!toast || !msgEl) return;

            msgEl.textContent = msg;
            toast.classList.remove('translate-y-16', 'opacity-0');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('translate-y-16', 'opacity-0');
            }, 2400);
        }

        function renderAll() {
            const page = getActivePage();
            applyTheme();
            renderSidebar();
            renderBreadcrumbs(page);
            renderPageHeader(page);
            renderBlocks();
        }

        document.addEventListener('click', (e) => {
            const emojiPicker = document.getElementById('emoji-picker');
            if (emojiPicker && !emojiPicker.classList.contains('hidden') && !emojiPicker.contains(e.target)) {
                emojiPicker.classList.add('hidden');
            }

            const widgetMenu = document.getElementById('widget-dropdown-menu');
            const widgetContainer = document.getElementById('widget-dropdown-container');
            if (widgetMenu && !widgetMenu.classList.contains('hidden') && !widgetContainer?.contains(e.target)) {
                widgetMenu.classList.add('hidden');
            }

            const slashMenu = document.getElementById('slash-menu');
            if (slashMenu && !slashMenu.classList.contains('hidden') && !slashMenu.contains(e.target)) {
                closeSlashMenu();
            }
        });

        function initWorkspace() {
            if (window.innerWidth < 768) {
                workspaceState.sidebarOpen = false;
            }
            toggleSidebar(Boolean(workspaceState.sidebarOpen));
            renderAll();
            startCountdownTicker();
            startDateProgressTicker();
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initWorkspace);
        } else {
            initWorkspace();
        }
