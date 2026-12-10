// === Mobile navigation and shared DOM references ===
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const toast = document.getElementById('demoToast');
let hideTimer;
menuToggle?.addEventListener('click', () => {
    const nextOpen = mobileMenu.hidden;
    mobileMenu.hidden = !nextOpen;
    menuToggle.setAttribute('aria-expanded', String(nextOpen));
    menuToggle.setAttribute('aria-label', nextOpen ? 'Close menu' : 'Open menu');
});
// === Placeholder destination feedback ===
function showDemoNotice(label) {
    toast.textContent = `${label}: demonstration link — destination not yet implemented.`;
    toast.classList.add('visible');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => toast.classList.remove('visible'), 3600);
}
document.querySelectorAll('[data-demo-link]').forEach(link => link.addEventListener('click', e => {
    e.preventDefault();
    showDemoNotice(link.textContent.trim());
    closeDropdowns();
    mobileMenu.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
}));
// Independent, accessible drop-downs for Certifications and Resources.
const dropdownTriggers = [...document.querySelectorAll('.nav-trigger, .mobile-dropdown-trigger')];
function closeDropdowns(except = null) {
    dropdownTriggers.forEach(trigger => {
        if (trigger === except)
            return;
        trigger.setAttribute('aria-expanded', 'false');
        const panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (panel)
            panel.hidden = true;
    });
}
dropdownTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
        const panel = document.getElementById(trigger.getAttribute('aria-controls'));
        if (!panel)
            return;
        const shouldOpen = trigger.getAttribute('aria-expanded') !== 'true';
        closeDropdowns(trigger);
        trigger.setAttribute('aria-expanded', String(shouldOpen));
        panel.hidden = !shouldOpen;
    });
});
document.addEventListener('pointerdown', event => {
    if (!event.target.closest('.nav-dropdown, .mobile-dropdown'))
        closeDropdowns();
});
document.addEventListener('keydown', event => {
    if (event.key !== 'Escape')
        return;
    const openTrigger = dropdownTriggers.find(t => t.getAttribute('aria-expanded') === 'true');
    closeDropdowns();
    if (openTrigger)
        openTrigger.focus();
});
// Reset nested menus when the mobile drawer is closed.
menuToggle?.addEventListener('click', () => { if (mobileMenu.hidden)
    closeDropdowns(); });
/* Certification discovery.
   Scheduling and voucher purchasing are handled on existing external GCG services. */
(() => {
    const BOOKING = "https://live.vcita.com/site/getcertifiedglobal/online-scheduling";
    // === Certification program data ===
    const programs = [
        {
            name: 'Microsoft Office Specialist',
            symbol: 'MOS',
            category: 'productivity',
            categoryLabel: 'PRODUCTIVITY',
            colors: ['#184e72', '#0b2946'],
            url: null,
            description: 'Official Microsoft Office Specialist pathways, including Microsoft 365 Apps and Office 2019.',
            exams: [
                'MO-110 Word · MO-210 Excel · MO-310 PowerPoint · MO-111 Word Expert · MO-211 Excel Expert',
                'Office 2019: Word, Excel, PowerPoint, Outlook, Access (see program details for exam codes)'
            ]
        },
        {
            name: 'Adobe Certified Professional',
            symbol: 'ACP',
            category: 'creative',
            categoryLabel: 'CREATIVE & DESIGN',
            colors: ['#2d6d65', '#12453f'],
            url: null,
            description: 'Professional certification pathways for Adobe creative applications and content production.',
            exams: ['Photoshop', 'Illustrator', 'InDesign', 'Premiere Pro', 'After Effects']
        },
        {
            name: 'Information Technology Specialist',
            symbol: 'ITS',
            category: 'technology',
            categoryLabel: 'TECHNOLOGY',
            colors: ['#0e3360', '#0c526f'],
            url: null,
            description: 'Foundational IT credentials covering technology, development, and data.',
            exams: ['Python', 'Networking', 'Cybersecurity', 'Databases', 'Data Analytics']
        },
        {
            name: 'Cisco Certified Support Technician',
            symbol: 'CCST',
            category: 'technology',
            categoryLabel: 'TECHNOLOGY',
            colors: ['#176f7b', '#0c3c53'],
            url: null,
            description: 'Entry-level Cisco certification pathways across technical support and networking.',
            exams: ['IT Support', 'Networking', 'Cybersecurity']
        },
        {
            name: 'Intuit Certifications',
            symbol: 'INT',
            category: 'business',
            categoryLabel: 'BUSINESS',
            colors: ['#7b642e', '#3f572c'],
            url: null,
            description: 'Credential pathways for practical accounting, bookkeeping and business skills.',
            exams: ['QuickBooks Online', 'Bookkeeping', 'Personal Finance']
        }
    ];
    let filtered = [...programs], selected = 0, category = 'all';
    const row = document.getElementById('nfRow');
    // Shared script: the certification directory exists only on the index page.
    if (!row)
        return;
    const search = document.getElementById('catalogSearch');
    const prev = document.getElementById('nfPrev'), next = document.getElementById('nfNext');
    // CERTIFICATION SCROLL CONTROLS — adjust here to disable auto-scroll on card selection.
    const autoScrollOnSelection = true;
    const detail = document.getElementById('certDetail');
    const carousel = document.getElementById('certCarousel');
    const backLink = document.getElementById('certBackLink');
    // === Certification scrolling and selection ===
    function scrollToCertificationSection(target, focusTarget) {
        // CSS scroll-margin-top keeps the destination below the fixed navigation.
        focusTarget?.focus({ preventScroll: true });
        target.scrollIntoView({
            block: 'start',
            inline: 'nearest',
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
        });
    }
    function setSelected(i) {
        if (!filtered.length)
            return;
        selected = Math.max(0, Math.min(i, filtered.length - 1));
        update();
        if (autoScrollOnSelection)
            scrollToCertificationSection(detail, document.getElementById('certName'));
    }
    backLink.addEventListener('click', event => {
        event.preventDefault();
        scrollToCertificationSection(carousel, row.querySelector('.nf-card.is-selected') || row);
    });
    // === Certification card creation ===
    function makeCard(p, i) {
        const li = document.createElement('li');
        li.className = 'nf-tile';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'nf-card';
        btn.style.setProperty('--tile-a', p.colors[0]);
        btn.style.setProperty('--tile-b', p.colors[1]);
        btn.setAttribute('aria-label', `View ${p.name}`);
        btn.setAttribute('aria-controls', 'certDetail');
        const visual = document.createElement('span');
        visual.className = 'nf-art';
        const mark = document.createElement('span');
        mark.className = 'nf-mark';
        mark.textContent = p.symbol;
        const artLabel = document.createElement('span');
        artLabel.className = 'nf-art-label';
        artLabel.textContent = 'CERTIFICATION PATHWAY';
        visual.append(mark, artLabel);
        const meta = document.createElement('span');
        meta.className = 'nf-meta';
        const title = document.createElement('strong');
        title.textContent = p.name;
        const sub = document.createElement('small');
        sub.textContent = p.categoryLabel + ' · VIEW DETAILS';
        meta.append(title, sub);
        const selectedLabel = document.createElement('span');
        selectedLabel.className = 'nf-selected-indicator';
        selectedLabel.textContent = 'SELECTED';
        btn.append(visual, meta, selectedLabel);
        btn.addEventListener('click', () => setSelected(i));
        li.append(btn);
        return li;
    }
    // === Carousel rendering ===
    function render() {
        row.replaceChildren();
        if (!filtered.length) {
            row.innerHTML = '<li class="nf-empty">No matching pathways. Try another search.</li>';
            document.getElementById('certName').textContent = 'No matching certifications';
            document.getElementById('certDescription').textContent = 'Try searching by another name or category.';
            document.getElementById('certQualities').replaceChildren();
            document.getElementById('certExamList').replaceChildren();
            return;
        }
        filtered.forEach((p, i) => row.append(makeCard(p, i)));
        update();
        requestAnimationFrame(syncArrows);
    }
    // === Selected certification details ===
    function update() {
        const p = filtered[selected];
        if (!p)
            return;
        row.querySelectorAll('.nf-card').forEach((b, i) => {
            b.classList.toggle('is-selected', i === selected);
            b.setAttribute('aria-pressed', String(i === selected));
        });
        document.getElementById('certCategory').textContent = p.categoryLabel;
        document.getElementById('certName').textContent = p.name;
        document.getElementById('certDescription').textContent = p.description;
        const q = document.getElementById('certQualities');
        q.replaceChildren();
        const exams = document.getElementById('certExamList');
        exams.replaceChildren();
        const label = document.createElement('strong');
        label.textContent = 'Examples of available exam topics';
        exams.append(label);
        const ul = document.createElement('ul');
        p.exams.forEach(s => { let li = document.createElement('li'); li.textContent = s; ul.append(li); });
        exams.append(ul);
        const detailsLink = document.getElementById('certDetails');
        if (p.url) {
            detailsLink.href = p.url;
            detailsLink.removeAttribute('aria-disabled');
            detailsLink.target = '_blank';
            detailsLink.rel = 'noopener noreferrer';
        }
        else {
            detailsLink.removeAttribute('href');
            detailsLink.setAttribute('aria-disabled', 'true');
        }
        document.getElementById('certSchedule').href = BOOKING;
    }
    // === Carousel navigation ===
    function syncArrows() {
        const max = row.scrollWidth - row.clientWidth;
        prev.disabled = row.scrollLeft < 5;
        next.disabled = max < 5 || row.scrollLeft >= max - 5;
    }
    function scrollRow(direction) {
        row.scrollBy({
            left: direction * row.clientWidth * .8,
            behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
        });
    }
    prev.addEventListener('click', () => scrollRow(-1));
    next.addEventListener('click', () => scrollRow(1));
    row.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows);
    row.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        scrollRow(e.key === 'ArrowRight' ? 1 : -1);
    } });
    // === Search and category filtering ===
    function filter() {
        const term = search.value.trim().toLowerCase();
        filtered = programs.filter(p =>
            (category === 'all' || p.category === category) &&
            [p.name, p.description, ...p.exams].join(' ').toLowerCase().includes(term)
        );
        selected = 0;
        render();
    }
    search.addEventListener('input', filter);
    document.querySelectorAll('[data-filter]').forEach(b =>
        b.addEventListener('click', () => {
            category = b.dataset.filter;
            document.querySelectorAll('[data-filter]').forEach(x => {
                x.classList.toggle('is-active', x === b);
                x.setAttribute('aria-pressed', String(x === b));
            });
            filter();
        })
    );
    render();
})();
/* Footer preview controls — no subscriber data is sent or stored. */
(() => {
    const signup = document.getElementById('footerSignup');
    // Newsletter destination intentionally null: no submission, storage or feedback.
    signup?.addEventListener('submit', event => event.preventDefault());
    document.querySelectorAll('[data-footer-demo]').forEach(el => {
        el.addEventListener('click', () => {
            const label = el.dataset.footerDemo;
            showDemoNotice(label);
        });
    });
})();
/* Stable-position navigation morph. */
(() => {
    const header = document.getElementById('siteHeader');
    if (!header)
        return;
    const threshold = 150;
    let raf = 0, compact = false;
    const update = () => {
        raf = 0;
        // Hysteresis avoids repeated toggling near the transition boundary.
        const next = compact ? window.scrollY > threshold - 25 : window.scrollY > threshold + 15;
        if (next === compact)
            return;
        compact = next;
        header.classList.toggle('is-pill', compact);
        document.body.classList.toggle('has-nav-pill', compact);
    };
    window.addEventListener('scroll', () => { if (!raf)
        raf = requestAnimationFrame(update); }, { passive: true });
    update();
})();
/* V1.13 — Restored index trust counter. */
/* C1 V9 / Verified historical exam total: presentation-only count-up.
   Does not simulate real-time tests, orders, or a live operational feed. */
(() => {
    const strip = document.getElementById('trustStrip');
    const output = document.getElementById('trustCount');
    if (!strip || !output)
        return;
    const total = 25000;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
        output.textContent = total.toLocaleString('en-US') + '+';
        return;
    }
    output.textContent = '0+';
    let played = false;
    const run = () => {
        if (played)
            return;
        played = true;
        const duration = 1450;
        let start;
        const step = t => {
            if (start === undefined)
                start = t;
            const progress = Math.min(1, (t - start) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            const value = Math.round(total * eased / 50) * 50;
            output.textContent = value.toLocaleString('en-US') + '+';
            if (progress < 1)
                requestAnimationFrame(step);
            else
                output.textContent = '25,000+';
        };
        requestAnimationFrame(step);
    };
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(entries => {
            if (entries.some(e => e.isIntersecting)) {
                observer.disconnect();
                run();
            }
        }, { threshold: .4 });
        observer.observe(strip);
    }
    else
        run();
})();
