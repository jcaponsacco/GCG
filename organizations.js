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
document.querySelectorAll('[data-demo-action]').forEach(button => button.addEventListener('click', () => {
    showDemoNotice(button.dataset.demoAction);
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
/* Footer study controls — no subscriber data is sent or stored. */
(() => {
    const signup = document.getElementById('footerSignup');
    const email = document.getElementById('footerEmail');
    const status = document.getElementById('footerSignupStatus');
    signup?.addEventListener('submit', event => {
        event.preventDefault();
        if (!email.checkValidity()) {
            status.textContent = 'Please enter a valid email address.';
            email.focus();
            return;
        }
        status.textContent = 'Design preview only — signup is not yet connected. No information was submitted.';
    });
    document.querySelectorAll('[data-footer-demo]').forEach(el => {
        el.addEventListener('click', () => {
            const label = el.dataset.footerDemo;
            const toast = document.getElementById('demoToast');
            if (toast) {
                toast.textContent = label + ' — destination pending website launch.';
                toast.classList.add('show');
                window.setTimeout(() => toast.classList.remove('show'), 3200);
            }
            else {
                window.alert(label + ' — destination pending website launch.');
            }
        });
    });
})();
/* FOUNDATIONAL V6: Stable-position nav morph, no layout-position swap.
   Based on the G2M design goal; its external CSS/main.js were not supplied. */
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
