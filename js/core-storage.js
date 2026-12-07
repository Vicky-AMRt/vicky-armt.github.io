        // MODULE 1: core-storage.js
        // Constants, state initialization, localStorage persistence, & JSON Backup
        // =========================================================================

        const STORAGE_KEY = 'vickyarmt_workspace_v1';
        const LEGACY_STORAGE_KEY = 'noma_workspace_v2';
        const SITE_DOMAIN = 'vickyarmt.free.nf';
        const COVERS = ['cover-aurora', 'cover-sunset', 'cover-forest', 'cover-midnight', 'cover-rose', 'cover-slate', 'cover-ocean', 'cover-lavender'];
        const EMOJIS = ['👋', '🎯', '📅', '🎬', '📊', '🚀', '💡', '⚡', '🔥', '📌', '📚', '🧠', '🎨', '🛠️', '🌱', '✨', '💼', '🗂️', '✅', '💬', '🔍', '🏆', '🌐', '🌸'];
        const CALLOUT_ICONS = ['💡', '✨', '📌', '🚀', '⚠️', '🔥', '✅', '🧠', '💬', '🎯'];
        const STATUS_CYCLE = ['Not Started', 'In Progress', 'Done', 'Blocked'];

        const EVENT_COLORS = {
            blue: {
                label: 'Blue',
                dot: 'bg-blue-500',
                pill: 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60'
            },
            emerald: {
                label: 'Green',
                dot: 'bg-emerald-500',
                pill: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60'
            },
            amber: {
                label: 'Amber',
                dot: 'bg-amber-500',
                pill: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60'
            },
            rose: {
                label: 'Rose',
                dot: 'bg-rose-500',
                pill: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/60'
            },
            purple: {
                label: 'Purple',
                dot: 'bg-purple-500',
                pill: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60'
            }
        };

        const PROGRESS_COLORS = {
            indigo: {
                name: 'Indigo',
                bar: 'bg-indigo-600 dark:bg-indigo-500',
                badge: 'bg-indigo-50 dark:bg-indigo-950/70',
                text: 'text-indigo-700 dark:text-indigo-300',
                swatch: 'bg-indigo-500'
            },
            emerald: {
                name: 'Emerald',
                bar: 'bg-emerald-600 dark:bg-emerald-500',
                badge: 'bg-emerald-50 dark:bg-emerald-950/70',
                text: 'text-emerald-700 dark:text-emerald-300',
                swatch: 'bg-emerald-500'
            },
            amber: {
                name: 'Amber',
                bar: 'bg-amber-500 dark:bg-amber-400',
                badge: 'bg-amber-50 dark:bg-amber-950/70',
                text: 'text-amber-700 dark:text-amber-300',
                swatch: 'bg-amber-500'
            },
            rose: {
                name: 'Rose',
                bar: 'bg-rose-600 dark:bg-rose-500',
                badge: 'bg-rose-50 dark:bg-rose-950/70',
                text: 'text-rose-700 dark:text-rose-300',
                swatch: 'bg-rose-500'
            },
            sky: {
                name: 'Sky',
                bar: 'bg-sky-600 dark:bg-sky-500',
                badge: 'bg-sky-50 dark:bg-sky-950/70',
                text: 'text-sky-700 dark:text-sky-300',
                swatch: 'bg-sky-500'
            }
        };

        const BLOCK_TYPES = [
            { type: 'text', label: 'Text', desc: 'Plain paragraph text', icon: 'align-left', category: 'Basic Blocks', keywords: 'paragraph plain text p' },
            { type: 'h1', label: 'Heading 1', desc: 'Large section heading', icon: 'heading-1', category: 'Basic Blocks', keywords: 'h1 title big heading' },
            { type: 'h2', label: 'Heading 2', desc: 'Medium section heading', icon: 'heading-2', category: 'Basic Blocks', keywords: 'h2 subtitle heading' },
            { type: 'h3', label: 'Heading 3', desc: 'Small section heading', icon: 'heading-3', category: 'Basic Blocks', keywords: 'h3 small heading' },
            { type: 'todo', label: 'To-do List', desc: 'Track tasks with checkboxes', icon: 'check-square', category: 'Basic Blocks', keywords: 'checkbox task check todo' },
            { type: 'bullet', label: 'Bulleted List', desc: 'Create a simple bulleted list', icon: 'list', category: 'Basic Blocks', keywords: 'ul bullet points list' },
            { type: 'numbered', label: 'Numbered List', desc: 'Create an ordered numbered list', icon: 'list-ordered', category: 'Basic Blocks', keywords: 'ol numbered ordered list' },
            { type: 'callout', label: 'Callout', desc: 'Make important notes stand out', icon: 'sparkles', category: 'Basic Blocks', keywords: 'note highlight alert callout box' },
            { type: 'quote', label: 'Quote', desc: 'Capture a quote or excerpt', icon: 'quote', category: 'Basic Blocks', keywords: 'blockquote citation quote' },
            { type: 'code', label: 'Code', desc: 'Capture a formatted code snippet', icon: 'code-2', category: 'Basic Blocks', keywords: 'pre snippet programming code' },
            { type: 'divider', label: 'Divider', desc: 'Visually divide blocks with a line', icon: 'minus', category: 'Basic Blocks', keywords: 'hr line separator divider' },
            { type: 'database', label: 'Database Table', desc: 'Inline table with editable cells & status pills', icon: 'table-2', category: 'Basic Blocks', keywords: 'table grid database spreadsheet tracker' },
            { type: 'calendar', label: 'Calendar', desc: 'Interactive monthly calendar with day events', icon: 'calendar', category: 'Media & Widgets', keywords: 'calendar schedule month dates events' },
            { type: 'image', label: 'Photo / Image', desc: 'Embed from URL or upload a local photo', icon: 'image', category: 'Media & Widgets', keywords: 'photo picture image upload gallery' },
            { type: 'link', label: 'Web Bookmark', desc: 'Save a rich link preview card', icon: 'bookmark', category: 'Media & Widgets', keywords: 'link bookmark url website card' },
            { type: 'video', label: 'Video Embed', desc: 'Embed YouTube, Vimeo, or .mp4 video', icon: 'play-circle', category: 'Media & Widgets', keywords: 'video youtube vimeo mp4 media player' },
            { type: 'countdown', label: 'Countdown Timer', desc: 'Live ticking Days, Hours, Mins, Secs timer', icon: 'timer', category: 'Media & Widgets', keywords: 'countdown timer clock launch event' },
            { type: 'daycounter', label: 'Count to a Day', desc: 'Track Days Until or Days Since a milestone', icon: 'calendar-clock', category: 'Media & Widgets', keywords: 'days until days since counter milestone date' },
            { type: 'progress', label: 'Progress Bar', desc: 'Track manual values, specific pages, or tasks', icon: 'sliders-horizontal', category: 'Media & Widgets', keywords: 'progress bar goal percentage tracker slider pages tasks' }
        ];

        function uid() {
            return 'id_' + Math.random().toString(36).slice(2, 9) + '_' + Date.now().toString(36);
        }

        function escapeHtml(str) {
            return String(str ?? '')
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function stripHtmlText(html) {
            const tmp = document.createElement('div');
            tmp.innerHTML = html || '';
            return tmp.innerText || tmp.textContent || '';
        }

        function toDateKey(dateObj) {
            const y = dateObj.getFullYear();
            const m = String(dateObj.getMonth() + 1).padStart(2, '0');
            const d = String(dateObj.getDate()).padStart(2, '0');
            return `${y}-${m}-${d}`;
        }

        function parseDateKey(key) {
            if (!key || !/^\d{4}-\d{2}-\d{2}$/.test(key)) return new Date();
            const [y, m, d] = key.split('-').map(Number);
            return new Date(y, m - 1, d);
        }

        function addDaysToDateKey(baseDate, days) {
            const copy = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate());
            copy.setDate(copy.getDate() + days);
            return toDateKey(copy);
        }

        function formatFutureDatetimeLocal(daysAhead, hour = 12, minute = 0) {
            const d = new Date();
            d.setDate(d.getDate() + daysAhead);
            const y = d.getFullYear();
            const m = String(d.getMonth() + 1).padStart(2, '0');
            const day = String(d.getDate()).padStart(2, '0');
            const hh = String(hour).padStart(2, '0');
            const mm = String(minute).padStart(2, '0');
            return `${y}-${m}-${day}T${hh}:${mm}`;
        }

        function formatDisplayDate(dateKey) {
            const dt = parseDateKey(dateKey);
            return dt.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
        }

        function formatRelativeTime(timestamp) {
            if (!timestamp) return 'just now';
            const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
            if (diffSec < 10) return 'just now';
            if (diffSec < 60) return `${diffSec}s ago`;
            const diffMin = Math.floor(diffSec / 60);
            if (diffMin < 60) return `${diffMin}m ago`;
            const diffHr = Math.floor(diffMin / 60);
            if (diffHr < 24) return `${diffHr}h ago`;
            const diffDays = Math.floor(diffHr / 24);
            return `${diffDays}d ago`;
        }

        function getDefaultState() {
            const now = Date.now();
            const today = new Date();
            const todayKey = toDateKey(today);
            const plus3Key = addDaysToDateKey(today, 3);
            const plus7Key = addDaysToDateKey(today, 7);
            const minus2Key = addDaysToDateKey(today, -2);
            const sampleBannerUrl = 'https://placehold.co/1200x520/312e81/e0e7ff?text=vickyarmt.free.nf+%C2%B7+Personal+Workspace';

            return {
                workspaceName: "Vicky's Space",
                domain: SITE_DOMAIN,
                theme: 'light',
                sidebarOpen: true,
                activePageId: 'page_welcome_vicky',
                expandedPages: {},
                pages: [
                    {
                        id: 'page_welcome_vicky',
                        parentId: null,
                        title: 'Welcome to vickyarmt.free.nf',
                        icon: '👋',
                        cover: 'cover-aurora',
                        updatedAt: now,
                        blocks: [
                            {
                                id: uid(),
                                type: 'callout',
                                icon: '✨',
                                content: 'Welcome to your personal workspace at <b>vickyarmt.free.nf</b>! Progress bars below can track <b>specific pages you choose</b> (not all pages), individual tasks, or manual sliders.'
                            },
                            { id: uid(), type: 'h2', content: 'Cross-Page Progress Rollup' },
                            {
                                id: uid(),
                                type: 'progress',
                                title: 'Selected Pages Rollup (Planner + Project Tracker)',
                                mode: 'selected_pages',
                                linkedPageIds: ['page_monthly_planner', 'page_project_tracker'],
                                includeDbTasks: true,
                                linkedTaskIds: [],
                                current: 0,
                                max: 100,
                                color: 'indigo',
                                editing: false
                            },
                            { id: uid(), type: 'h3', content: 'Quick Setup Checklist (This Page)' },
                            { id: uid(), type: 'todo', checked: true, content: 'Deploy index.html on vickyarmt.free.nf' },
                            { id: uid(), type: 'todo', checked: false, content: 'Type "/" on any empty line to insert blocks or interactive widgets' },
                            { id: uid(), type: 'todo', checked: false, content: 'Click "Backup JSON" in the sidebar to download a portable backup file' },
                            {
                                id: uid(),
                                type: 'daycounter',
                                title: 'Domain Launch Milestone (vickyarmt.free.nf)',
                                targetDate: todayKey,
                                mode: 'since',
                                editing: false
                            }
                        ]
                    },
                    {
                        id: 'page_monthly_planner',
                        parentId: null,
                        title: 'Monthly Planner',
                        icon: '📅',
                        cover: 'cover-ocean',
                        updatedAt: now - 1200000,
                        blocks: [
                            { id: uid(), type: 'text', content: 'Click any date on the calendar below to view, add, or color-code your upcoming events and deadlines.' },
                            {
                                id: uid(),
                                type: 'calendar',
                                viewYear: today.getFullYear(),
                                viewMonth: today.getMonth(),
                                selectedDate: todayKey,
                                events: {
                                    [minus2Key]: [{ id: uid(), title: 'Domain Registered', color: 'emerald' }],
                                    [todayKey]: [
                                        { id: uid(), title: 'Customize Workspace Pages', color: 'blue' },
                                        { id: uid(), title: 'Download First JSON Backup', color: 'purple' }
                                    ],
                                    [plus3Key]: [{ id: uid(), title: 'Weekly Goal Check-In', color: 'amber' }],
                                    [plus7Key]: [{ id: uid(), title: 'Monthly Review Session', color: 'rose' }]
                                }
                            },
                            { id: uid(), type: 'h2', content: 'Next Big Event Countdown' },
                            {
                                id: uid(),
                                type: 'countdown',
                                title: 'Next Major Milestone Countdown',
                                targetDate: formatFutureDatetimeLocal(14, 18, 0),
                                editing: false
                            },
                            { id: uid(), type: 'h3', content: 'Weekly Action Checklist' },
                            { id: uid(), type: 'todo', checked: true, content: 'Set up monthly calendar events' },
                            { id: uid(), type: 'todo', checked: false, content: 'Configure target date for the countdown timer' }
                        ]
                    },
                    {
                        id: 'page_media_inspiration',
                        parentId: null,
                        title: 'Media & Inspiration',
                        icon: '🎬',
                        cover: 'cover-lavender',
                        updatedAt: now - 2400000,
                        blocks: [
                            { id: uid(), type: 'text', content: 'Collect visual inspiration, upload local photos, bookmark articles, and embed focus videos.' },
                            {
                                id: uid(),
                                type: 'image',
                                url: sampleBannerUrl,
                                caption: 'Workspace header banner for vickyarmt.free.nf — click Replace to upload any photo from your device.',
                                width: 'full',
                                editing: false
                            },
                            {
                                id: uid(),
                                type: 'link',
                                url: 'https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage',
                                title: 'MDN Web Docs — Client-Side Storage Guide',
                                description: 'Reference guide for how browser storage and JSON backups keep your workspace fast and private.',
                                tag: 'Reference',
                                editing: false
                            },
                            {
                                id: uid(),
                                type: 'video',
                                url: 'https://www.youtube.com/watch?v=jfKfPfyJRdk',
                                caption: 'Lo-fi study & focus stream embedded right inside your page.',
                                editing: false
                            }
                        ]
                    },
                    {
                        id: 'page_project_tracker',
                        parentId: null,
                        title: 'Project Tracker',
                        icon: '📊',
                        cover: 'cover-sunset',
                        updatedAt: now - 3600000,
                        blocks: [
                            { id: uid(), type: 'callout', icon: '🚀', content: 'Click any Status badge in the table below to cycle between Not Started, In Progress, Done, and Blocked.' },
                            {
                                id: uid(),
                                type: 'progress',
                                title: 'Q4 Deliverables Completion',
                                mode: 'selected_pages',
                                linkedPageIds: ['page_project_tracker'],
                                includeDbTasks: true,
                                linkedTaskIds: [],
                                current: 60,
                                max: 100,
                                color: 'emerald',
                                editing: false
                            },
                            {
                                id: uid(),
                                type: 'database',
                                columns: ['Task / Deliverable', 'Category', 'Status', 'Target Date'],
                                rows: [
                                    { id: uid(), cells: ['Publish site on vickyarmt.free.nf', 'Hosting', 'Done', 'Today'] },
                                    { id: uid(), cells: ['Organize Monthly Planner', 'Planning', 'In Progress', 'This Week'] },
                                    { id: uid(), cells: ['Save JSON Backup to Drive', 'Backup', 'Not Started', 'Friday'] }
                                ]
                            },
                            { id: uid(), type: 'h3', content: 'Workspace Backup Schema' },
                            { id: uid(), type: 'code', content: '{\n  "domain": "vickyarmt.free.nf",\n  "backupFormat": "JSON v1",\n  "portable": true\n}' }
                        ]
                    }
                ]
            };
        }

        function safeGetStorage(key) {
            try {
                return window.localStorage ? window.localStorage.getItem(key) : null;
            } catch {
                return null;
            }
        }

        function safeSetStorage(key, value) {
            try {
                if (window.localStorage) {
                    window.localStorage.setItem(key, value);
                    return true;
                }
            } catch (e) {
                console.warn('localStorage write unavailable:', e);
            }
            return false;
        }

        function loadState() {
            try {
                const raw = safeGetStorage(STORAGE_KEY) || safeGetStorage(LEGACY_STORAGE_KEY);
                if (raw) {
                    const parsed = JSON.parse(raw);
                    if (parsed && Array.isArray(parsed.pages) && parsed.pages.length > 0) {
                        return parsed;
                    }
                }
            } catch (e) {
                console.warn('Could not parse saved workspace state, loading starter template.', e);
            }
            return getDefaultState();
        }

        let workspaceState = loadState();
        let slashMenuState = { open: false, blockId: null, filter: '', selectedIndex: 0 };
        let saveTimeout = null;
        let countdownIntervalId = null;
        let validatedBackupPayload = null;
        let resetConfirmArmed = false;

        function saveState() {
            const statusEl = document.getElementById('save-status');
            if (statusEl) statusEl.textContent = 'Saving...';

            clearTimeout(saveTimeout);
            saveTimeout = setTimeout(() => {
                const ok = safeSetStorage(STORAGE_KEY, JSON.stringify(workspaceState));
                if (statusEl) statusEl.textContent = ok ? 'Saved' : 'Session memory';
            }, 180);
        }

        function touchPage(page) {
            if (!page) return;
            page.updatedAt = Date.now();
            const label = document.getElementById('last-edited-label');
            if (label) label.textContent = `Last edited ${formatRelativeTime(page.updatedAt)}`;
            saveState();
        }

        function copyDomainUrl() {
            const url = `https://${SITE_DOMAIN}`;
            const tmp = document.createElement('textarea');
            tmp.value = url;
            document.body.appendChild(tmp);
            tmp.select();
            try {
                document.execCommand('copy');
                showToast(`Copied ${url}`);
            } catch {
                showToast(url);
            }
            document.body.removeChild(tmp);
        }

        function exportBackupJson() {
            const payload = {
                app: "Vicky's Workspace",
                domain: SITE_DOMAIN,
                exportedAt: new Date().toISOString(),
                version: 1,
                state: workspaceState
            };
            const dateStamp = toDateKey(new Date());
            const filename = `vickyarmt-workspace-backup-${dateStamp}.json`;
            const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = filename;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast(`Downloaded ${filename}`);
        }

        function openRestoreModal() {
            const modal = document.getElementById('restore-modal');
            const summaryEl = document.getElementById('current-workspace-summary');
            if (summaryEl) {
                const pageCount = workspaceState.pages.length;
                const blockCount = workspaceState.pages.reduce((acc, p) => acc + (p.blocks?.length || 0), 0);
                summaryEl.textContent = `Currently storing ${pageCount} ${pageCount === 1 ? 'page' : 'pages'} and ${blockCount} blocks.`;
            }
            resetConfirmArmed = false;
            const resetBtn = document.getElementById('reset-starter-btn');
            if (resetBtn) resetBtn.textContent = 'Reset to Starter Template';
            modal?.classList.remove('hidden');
            refreshIcons();
        }

        function closeRestoreModal() {
            document.getElementById('restore-modal')?.classList.add('hidden');
        }

        function clearRestoreInput() {
            const ta = document.getElementById('restore-json-textarea');
            const fi = document.getElementById('restore-file-input');
            const box = document.getElementById('restore-preview-box');
            if (ta) ta.value = '';
            if (fi) fi.value = '';
            if (box) box.classList.add('hidden');
            validatedBackupPayload = null;
            document.getElementById('btn-merge-backup').disabled = true;
            document.getElementById('btn-replace-backup').disabled = true;
        }

        function handleRestoreFileSelect(event) {
            const file = event.target.files?.[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                const ta = document.getElementById('restore-json-textarea');
                if (ta) {
                    ta.value = e.target.result || '';
                    validateRestoreJsonInput();
                }
            };
            reader.readAsText(file);
        }

        function validateRestoreJsonInput() {
            const ta = document.getElementById('restore-json-textarea');
            const box = document.getElementById('restore-preview-box');
            const mergeBtn = document.getElementById('btn-merge-backup');
            const replaceBtn = document.getElementById('btn-replace-backup');
            if (!ta || !box) return;

            const raw = ta.value.trim();
            if (!raw) {
                box.classList.add('hidden');
                validatedBackupPayload = null;
                mergeBtn.disabled = true;
                replaceBtn.disabled = true;
                return;
            }

            try {
                const parsed = JSON.parse(raw);
                const candidateState = parsed.state && Array.isArray(parsed.state.pages)
                    ? parsed.state
                    : Array.isArray(parsed.pages)
                        ? parsed
                        : null;

                if (!candidateState || candidateState.pages.length === 0) {
                    throw new Error('JSON does not contain a valid pages array.');
                }

                validatedBackupPayload = candidateState;
                const pageCount = candidateState.pages.length;
                const blockCount = candidateState.pages.reduce((sum, p) => sum + (p.blocks?.length || 0), 0);

                box.className = 'p-3.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 space-y-1';
                box.innerHTML = `
                    <div class="font-semibold flex items-center gap-1.5">
                        <i data-lucide="check-circle-2" class="w-4 h-4"></i>
                        <span>Valid Workspace Backup Ready</span>
                    </div>
                    <div class="text-[11px] opacity-90">Found <b>${pageCount}</b> ${pageCount === 1 ? 'page' : 'pages'} and <b>${blockCount}</b> blocks. Choose <b>Merge Pages</b> or <b>Replace Workspace</b> below.</div>
                `;
                box.classList.remove('hidden');
                mergeBtn.disabled = false;
                replaceBtn.disabled = false;
                refreshIcons();
            } catch (err) {
                validatedBackupPayload = null;
                box.className = 'p-3.5 rounded-xl border border-rose-500/30 bg-rose-500/10 text-rose-700 dark:text-rose-300 space-y-1';
                box.innerHTML = `
                    <div class="font-semibold flex items-center gap-1.5">
                        <i data-lucide="alert-circle" class="w-4 h-4"></i>
                        <span>Invalid JSON Format</span>
                    </div>
                    <div class="text-[11px] opacity-90">${escapeHtml(err.message)}</div>
                `;
                box.classList.remove('hidden');
                mergeBtn.disabled = true;
                replaceBtn.disabled = true;
                refreshIcons();
            }
        }

        function executeRestore(mode) {
            if (!validatedBackupPayload || !Array.isArray(validatedBackupPayload.pages)) return;
            const incomingPages = JSON.parse(JSON.stringify(validatedBackupPayload.pages));

            if (mode === 'replace') {
                workspaceState = {
                    ...getDefaultState(),
                    ...validatedBackupPayload,
                    pages: incomingPages,
                    activePageId: validatedBackupPayload.activePageId || incomingPages[0].id
                };
                showToast('Workspace replaced from JSON backup');
            } else if (mode === 'merge') {
                const idMap = new Map();
                const blockIdMap = new Map();
                incomingPages.forEach(p => {
                    idMap.set(p.id, uid());
                    (p.blocks || []).forEach(b => {
                        if (b && b.id) blockIdMap.set(b.id, uid());
                    });
                });

                const remappedPages = incomingPages.map(p => ({
                    ...p,
                    id: idMap.get(p.id),
                    parentId: p.parentId && idMap.has(p.parentId) ? idMap.get(p.parentId) : null,
                    updatedAt: p.updatedAt || Date.now(),
                    blocks: (p.blocks || []).map(b => {
                        const nextBlock = { ...b, id: blockIdMap.get(b.id) || uid() };
                        if (Array.isArray(nextBlock.linkedPageIds)) {
                            nextBlock.linkedPageIds = nextBlock.linkedPageIds.map(pid => idMap.get(pid) || pid);
                        }
                        if (Array.isArray(nextBlock.linkedTaskIds)) {
                            nextBlock.linkedTaskIds = nextBlock.linkedTaskIds.map(ref => {
                                if (ref.startsWith('todo:')) {
                                    const oldId = ref.slice(5);
                                    return `todo:${blockIdMap.get(oldId) || oldId}`;
                                }
                                if (ref.startsWith('db:')) {
                                    const parts = ref.split(':');
                                    const oldDbId = parts[1];
                                    return `db:${blockIdMap.get(oldDbId) || oldDbId}:${parts[2] || ''}`;
                                }
                                return ref;
                            });
                        }
                        return nextBlock;
                    })
                }));

                workspaceState.pages.push(...remappedPages);
                if (remappedPages[0]) workspaceState.activePageId = remappedPages[0].id;
                showToast(`Merged ${remappedPages.length} pages into workspace`);
            }

            saveState();
            clearRestoreInput();
            closeRestoreModal();
            renderAll();
        }

        function confirmResetStarterWorkspace() {
            const btn = document.getElementById('reset-starter-btn');
            if (!resetConfirmArmed) {
                resetConfirmArmed = true;
                if (btn) btn.textContent = 'Click again to confirm reset';
                return;
            }
            workspaceState = getDefaultState();
            saveState();
            clearRestoreInput();
            closeRestoreModal();
            renderAll();
            showToast('Workspace reset to starter template');
        }

        // =========================================================================
