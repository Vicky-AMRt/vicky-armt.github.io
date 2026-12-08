        // MODULE 3: images.js
        // Photo / Image widget rendering, URL embedding, & local upload compression
        // =========================================================================

        function buildImageWidget(block) {
            const container = document.createElement('div');
            container.className = 'my-3';

            const widthClass = block.width === 'compact'
                ? 'max-w-sm mx-auto'
                : block.width === 'full'
                    ? 'w-full'
                    : 'max-w-xl mx-auto';

            if (!block.url || block.editing) {
                container.innerHTML = `
                    <div class="p-4 rounded-xl border border-notion-border dark:border-notion-darkBorder bg-notion-sidebar/70 dark:bg-notion-darkSidebar/70 space-y-3 text-xs">
                        <div class="flex items-center justify-between">
                            <div class="flex items-center gap-2 font-semibold text-notion-text dark:text-notion-darkText">
                                <i data-lucide="image" class="w-4 h-4 text-indigo-500"></i>
                                <span>Embed or Upload Photo</span>
                            </div>
                            ${block.url ? `<button type="button" onclick="toggleImageEdit('${block.id}')" class="text-notion-muted hover:text-notion-text">Cancel</button>` : ''}
                        </div>
                        <div class="flex flex-col sm:flex-row gap-2">
                            <input id="img-url-input-${block.id}" type="url" value="${escapeHtml(block.url && !block.url.startsWith('data:') ? block.url : '')}"
                                placeholder="Paste image URL (https://...)"
                                onkeydown="if(event.key==='Enter'){ event.preventDefault(); saveImageUrl('${block.id}'); }"
                                class="flex-1 px-3 py-2 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 outline-none focus:border-indigo-500">
                            <button type="button" onclick="saveImageUrl('${block.id}')"
                                class="px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold transition-colors shrink-0">
                                Embed URL
                            </button>
                        </div>
                        <div class="flex items-center justify-between pt-1">
                            <label class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-notion-border dark:border-notion-darkBorder bg-white dark:bg-zinc-800 hover:bg-notion-hover dark:hover:bg-zinc-700 cursor-pointer font-medium transition-colors">
                                <i data-lucide="upload" class="w-3.5 h-3.5 text-emerald-600"></i>
                                <span>Upload Local Photo</span>
                                <input type="file" accept="image/*" onchange="handleImageFileUpload('${block.id}', event)" class="hidden">
                            </label>
                            <span class="text-[11px] text-notion-muted">Auto-compressed for fast JSON backups</span>
                        </div>
                    </div>
                `;
                return container;
            }

            const fallbackPlaceholder = 'https://placehold.co/900x450/27272a/a1a1aa?text=Image+Unavailable';
            container.innerHTML = `
                <figure class="group/img relative ${widthClass} rounded-xl border border-notion-border dark:border-notion-darkBorder bg-notion-sidebar/40 dark:bg-zinc-900/50 overflow-hidden shadow-sm">
                    <div class="relative">
                        <img src="${escapeHtml(block.url)}" alt="${escapeHtml(block.caption || 'Embedded photo')}"
                            onerror="this.onerror=null; this.src='${fallbackPlaceholder}';"
                            class="w-full h-auto max-h-[520px] object-cover block">
                        <div class="absolute top-2.5 right-2.5 opacity-0 group-hover/img:opacity-100 focus-within:opacity-100 flex items-center gap-1 bg-zinc-900/85 text-white px-2 py-1 rounded-lg text-[11px] backdrop-blur-sm transition-opacity">
                            <button type="button" onclick="setImageWidth('${block.id}', 'compact')" class="px-1.5 py-0.5 rounded ${block.width === 'compact' ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}">Small</button>
                            <button type="button" onclick="setImageWidth('${block.id}', 'standard')" class="px-1.5 py-0.5 rounded ${(!block.width || block.width === 'standard') ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}">Medium</button>
                            <button type="button" onclick="setImageWidth('${block.id}', 'full')" class="px-1.5 py-0.5 rounded ${block.width === 'full' ? 'bg-white/20 font-semibold' : 'hover:bg-white/10'}">Full</button>
                            <span class="opacity-40">|</span>
                            <button type="button" onclick="toggleImageEdit('${block.id}')" class="px-1.5 py-0.5 rounded hover:bg-white/10">Replace</button>
                        </div>
                    </div>
                    <figcaption class="px-3.5 py-2 border-t border-notion-border/60 dark:border-notion-darkBorder/60">
                        <div contenteditable="true" data-placeholder="Add a photo caption..." onblur="updateImageCaption('${block.id}', this.innerText)"
                            class="text-xs text-notion-muted dark:text-notion-darkMuted outline-none">${escapeHtml(block.caption || '')}</div>
                    </figcaption>
                </figure>
            `;
            return container;
        }

        function saveImageUrl(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            const input = document.getElementById(`img-url-input-${blockId}`);
            if (!block || !input) return;
            const url = input.value.trim();
            if (!url) {
                showToast('Please enter an image URL');
                return;
            }
            block.url = url;
            block.editing = false;
            touchPage(page);
            renderBlocks();
        }

        function compressImageFile(file, maxWidth = 1280, quality = 0.82) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = (ev) => {
                    const img = new Image();
                    img.onload = () => {
                        let w = img.width;
                        let h = img.height;
                        if (w > maxWidth) {
                            h = Math.round((h * maxWidth) / w);
                            w = maxWidth;
                        }
                        const canvas = document.createElement('canvas');
                        canvas.width = w;
                        canvas.height = h;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, w, h);
                        resolve(canvas.toDataURL('image/jpeg', quality));
                    };
                    img.onerror = reject;
                    img.src = ev.target.result;
                };
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        }

        async function handleImageFileUpload(blockId, event) {
            const file = event.target.files?.[0];
            if (!file) return;
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;

            try {
                const compressedDataUrl = await compressImageFile(file);
                block.url = compressedDataUrl;
                if (!block.caption) block.caption = file.name.replace(/\.[^/.]+$/, '');
                block.editing = false;
                touchPage(page);
                renderBlocks();
                showToast('Photo uploaded');
            } catch {
                showToast('Could not read image file');
            }
        }

        function setImageWidth(blockId, width) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.width = width;
            block.layoutW = null; // picking a preset replaces any custom pixel width
            touchPage(page);
            renderBlocks();
        }

        function updateImageCaption(blockId, caption) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.caption = caption.trim();
            touchPage(page);
        }

        function toggleImageEdit(blockId) {
            const page = getActivePage();
            const block = page?.blocks.find(b => b.id === blockId);
            if (!block) return;
            block.editing = !block.editing;
            renderBlocks();
        }

        // =========================================================================
