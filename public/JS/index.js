document.addEventListener("DOMContentLoaded", function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
    }

    const reveal = ScrollReveal();
    const sectionReveal = {
        duration: 850,
        distance: "24px",
        origin: "bottom",
        opacity: 0,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        viewFactor: 0.12,
        reset: false
    };

    reveal.reveal("#SobreMi .text-container > *", {
        ...sectionReveal,
        interval: 100
    });
    reveal.reveal("#SobreMi .image-container", {
        ...sectionReveal,
        origin: "right"
    });

    reveal.reveal("#projects .project-intro", sectionReveal);
    reveal.reveal("#experience .experience-intro", sectionReveal);
    reveal.reveal("#experience .experience-card", sectionReveal);
    reveal.reveal("#projects .project-item", {
        ...sectionReveal,
        interval: 100
    });

    reveal.reveal("#skills .container > .grid:first-child", sectionReveal);
    reveal.reveal("#skills .knowledge-card", {
        ...sectionReveal,
        interval: 100
    });

    reveal.reveal("#Mockup .container > :not(.mockup-carousel)", sectionReveal);
    reveal.reveal("#Mockup .mockup-carousel", sectionReveal);

    reveal.reveal("#contact .container > .grid:first-child", sectionReveal);
    reveal.reveal("#contact .caja-formulario > div", {
        ...sectionReveal,
        interval: 120
    });

    reveal.reveal(".footer-grid > div", {
        ...sectionReveal,
        interval: 120
    });
});
