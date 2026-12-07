        // MODULE 6: media-links-video.js
        // Web Bookmark link cards & YouTube / Vimeo / MP4 Video embed widgets
        // =========================================================================

        function buildLinkWidget(block) {
            const container = document.createElement('div');
            container.className = 'my-2.5';

            if (!block.url || block.editing) {
                container.innerHTML = `
                    <div class="p-4 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-notion-sidebar/70 dark:bg-notion-darkSidebar/70 space-y-2.5 text-xs">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2 font-semibold">
                                <i data-lucide="bookmark" class="w-4 h-4 text-sky-500"></i>
                                <span>Configure Web Bookmark</span>
                            </div>
                            ${block.url ? `<button type="button" onclick="toggleLinkEdit('${block.id}')" class="text-notion-muted hover:text-notion-text">Cancel</button>` : ''}
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            <input id="link-url-${block.id}" type="url" value="${escapeHtml(block.url || '')}" placeholder="https://example.com"
                                class="px-3 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                            <input id="link-title-${block.id}" type="text" value="${escapeHtml(block.title || '')}" placeholder="Bookmark title"
                                class="px-3 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                        </div>
                        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <input id="link-desc-${block.id}" type="text" value="${escapeHtml(block.description || '')}" placeholder="Short description (optional)"
                                class="sm:col-span-2 px-3 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                            <input id="link-tag-${block.id}" type="text" value="${escapeHtml(block.tag || '')}" placeholder="Tag (e.g. Resource)"
                                class="px-3 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                        </div>
                        <div class="flex justify-end">
                            <button type="button" onclick="saveLinkWidget('${block.id}')"
                                class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors">
                                Save Bookmark
                            </button>
                        </div>
                    </div>
                `;
                return container;
            }

            let hostname = block.url;
            try {
                hostname = new URL(block.url.startsWith('http') ? block.url : `https://${block.url}`).hostname;
            } catch {
                // Keep raw string
            }
            const safeHref = block.url.startsWith('http') ? block.url : `https://${block.url}`;

            container.innerHTML = `
                <div class="group/link relative rounded-xl border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-notion-darkSidebar/70 hover:bg-notion-hover/40 dark:hover:bg-zinc-800/70 transition-colors overflow-hidden">
                    <a href="${escapeHtml(safeHref)}" target="_blank" rel="noopener noreferrer" class="block p-3.5 pr-16">
                        <div class="flex items-center gap-2 mb-1">
                            <span class="font-semibold text-sm text-notion-text dark:text-notion-darkText truncate">${escapeHtml(block.title || safeHref)}</span>
                            ${block.tag ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-500/10 text-sky-700 dark:text-sky-300 shrink-0">${escapeHtml(block.tag)}</span>` : ''}
                        </div>
                        ${block.description ? `<p class="text-xs text-notion-muted dark:text-notion-darkMuted line-clamp-2 mb-2">${escapeHtml(block.description)}</p>` : ''}
                        <div class="flex items-center gap-1.5 text-[11px] font-mono text-notion-muted">
                            <i data-lucide="globe" class="w-3 h-3 shrink-0"></i>
                            <span class="truncate">${escapeHtml(hostname)}</span>
                            <i data-lucide="external-link" class="w-3 h-3 shrink-0 opacity-70"></i>
                        </div>
                    </a>
                    <button type="button" onclick="toggleLinkEdit('${block.id}')"
                        class="opacity-0 group-hover/link:opacity-100 absolute top-3 right-3 px-2 py-1 text-[11px] font-medium rounded-md border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 hover:bg-notion-hover transition-opacity">
                        Edit
                    </button>
                </div>
            `;
            return container;
        }

        function saveLinkWidget(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            const rawUrl = document.getElementById(`link-url-${blockId}`)?.value.trim() || '';
            if (!rawUrl) {
                showToast('Please enter a valid URL');
                return;
            }
            block.url = rawUrl.startsWith('http://') || rawUrl.startsWith('https://') ? rawUrl : `https://${rawUrl}`;
            block.title = document.getElementById(`link-title-${blockId}`)?.value.trim() || block.url;
            block.description = document.getElementById(`link-desc-${blockId}`)?.value.trim() || '';
            block.tag = document.getElementById(`link-tag-${blockId}`)?.value.trim() || '';
            block.editing = false;
            touchPage(page);
            renderBlocks();
        }

        function toggleLinkEdit(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.editing = !block.editing;
            renderBlocks();
        }

        function parseVideoEmbedUrl(rawUrl) {
            if (!rawUrl) return null;
            const url = rawUrl.trim();

            if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
                return { kind: 'file', src: url };
            }

            const ytMatch = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
            if (ytMatch && ytMatch[1]) {
                return { kind: 'iframe', src: `https://www.youtube.com/embed/${ytMatch[1]}` };
            }

            const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
            if (vimeoMatch && vimeoMatch[1]) {
                return { kind: 'iframe', src: `https://player.vimeo.com/video/${vimeoMatch[1]}` };
            }

            return null;
        }

        function buildVideoWidget(block) {
            const container = document.createElement('div');
            container.className = 'my-3';

            const parsed = parseVideoEmbedUrl(block.url);
            if (!parsed || block.editing) {
                container.innerHTML = `
                    <div class="p-4 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-notion-sidebar/70 dark:bg-notion-darkSidebar/70 space-y-2.5 text-xs">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2 font-semibold">
                                <i data-lucide="play-circle" class="w-4 h-4 text-rose-500"></i>
                                <span>Embed YouTube, Vimeo, or Video File</span>
                            </div>
                            ${parsed ? `<button type="button" onclick="toggleVideoEdit('${block.id}')" class="text-notion-muted hover:text-notion-text">Cancel</button>` : ''}
                        </div>
                        <input id="video-url-${block.id}" type="url" value="${escapeHtml(block.url || '')}"
                            placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/... or .mp4"
                            class="w-full px-3 py-2 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                        <div class="flex gap-2">
                            <input id="video-caption-${block.id}" type="text" value="${escapeHtml(block.caption || '')}"
                                placeholder="Optional video caption..."
                                class="flex-1 px-3 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                            <button type="button" onclick="saveVideoWidget('${block.id}')"
                                class="px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors shrink-0">
                                Embed Video
                            </button>
                        </div>
                    </div>
                `;
                return container;
            }

            const playerHtml = parsed.kind === 'file'
                ? `<video src="${escapeHtml(parsed.src)}" controls class="w-full aspect-video bg-black"></video>`
                : `<iframe src="${escapeHtml(parsed.src)}" title="Embedded video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen class="w-full aspect-video border-0"></iframe>`;

            container.innerHTML = `
                <div class="group/vid relative rounded-xl border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-notion-darkSidebar/70 overflow-hidden shadow-sm">
                    <div class="relative bg-black">
                        ${playerHtml}
                        <button type="button" onclick="toggleVideoEdit('${block.id}')"
                            class="opacity-0 group-hover/vid:opacity-100 absolute top-2.5 right-2.5 px-2.5 py-1 text-[11px] font-medium rounded-lg bg-zinc-900/85 text-white backdrop-blur-sm transition-opacity">
                            Change Video
                        </button>
                    </div>
                    ${block.caption ? `<div class="px-3.5 py-2 text-xs text-notion-muted border-t border-notion-border/60 dark:border-notion-darkBorder/60">${escapeHtml(block.caption)}</div>` : ''}
                </div>
            `;
            return container;
        }

        function saveVideoWidget(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            const rawUrl = document.getElementById(`video-url-${blockId}`)?.value.trim() || '';
            const parsed = parseVideoEmbedUrl(rawUrl);
            if (!parsed) {
                showToast('Enter a valid YouTube, Vimeo, or .mp4 URL');
                return;
            }
            block.url = rawUrl;
            block.caption = document.getElementById(`video-caption-${blockId}`)?.value.trim() || '';
            block.editing = false;
            touchPage(page);
            renderBlocks();
        }

        function toggleVideoEdit(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.editing = !block.editing;
            renderBlocks();
        }

        // =========================================================================
