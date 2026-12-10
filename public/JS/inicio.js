
document.addEventListener('DOMContentLoaded', function () {
    const yearElement = document.getElementById('anio');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const navbar = document.querySelector('.navbar-custom');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const navbarToggle = document.getElementById('navbarToggle');
    const colorToggle = document.getElementById('dropdownMenuButton');
    const colorMenu = document.getElementById('colorMenu');

    function setMenuOpen(isOpen) {
        navbarCollapse.classList.toggle('is-open', isOpen);
        navbarToggle.setAttribute('aria-expanded', String(isOpen));
        navbarToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    }

    function setColorMenuOpen(isOpen) {
        colorMenu.classList.toggle('hidden', !isOpen);
        colorToggle.setAttribute('aria-expanded', String(isOpen));
    }

    navbarToggle.addEventListener('click', function () {
        setMenuOpen(navbarToggle.getAttribute('aria-expanded') !== 'true');
    });

    colorToggle.addEventListener('click', function (event) {
        event.stopPropagation();
        setColorMenuOpen(colorToggle.getAttribute('aria-expanded') !== 'true');
    });

    colorMenu.querySelectorAll('[data-theme-color]').forEach(function (button) {
        button.addEventListener('click', function () {
            cambiarEstilos(button.dataset.themeColor);
        });
    });

    cambiarEstilos('rgb(16, 228, 217)');

    colorMenu.addEventListener('click', function () {
        setColorMenuOpen(false);
    });

    navbarCollapse.querySelectorAll('a.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            setMenuOpen(false);
            setColorMenuOpen(false);
        });
    });

    document.addEventListener('click', function (event) {
        if (!navbar.contains(event.target)) {
            setMenuOpen(false);
            setColorMenuOpen(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            setMenuOpen(false);
            setColorMenuOpen(false);
        }
    });
});

// Propósito: Código JavaScript para el boton 
document.addEventListener("DOMContentLoaded", function() {
    let mybutton = document.getElementById("backToTopBtn");

    window.onscroll = function() {
        scrollFunction();
    };

    function scrollFunction() {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            mybutton.style.display = "block";
        } else {
            mybutton.style.display = "none";
        }
    }

    scrollFunction();

    mybutton.addEventListener("click", function() {
        topFunction();
    });

    function topFunction() {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    }
});
document.addEventListener("DOMContentLoaded", function () {
    const navbar = document.querySelector(".navbar-custom");

    function updateNavbarBackground() {
        navbar.classList.toggle("transparent", window.scrollY <= 50);
    }

    updateNavbarBackground();

    window.addEventListener("scroll", updateNavbarBackground, { passive: true });
});

document.addEventListener("DOMContentLoaded", function () {
    if (window.innerWidth > 768) { 
        
    } else {
        // En móviles, muestra los elementos sin animación
        document.querySelectorAll('.navbar, .card, .barra1, .barra2, .adaptable1, .adaptable2, .adaptable3, .caja-formulario, .img-sobre, .info-sobre')
            .forEach(el => {
                el.style.transform = "none";
                el.style.visibility = "visible";
            });
    }
});

//cambiar colores a texto
function cambiarEstilos(color) {
    document.documentElement.style.setProperty("--color-tema", color);
    const lightThemeTextColors = {
        "rgb(99, 6, 6)": "#7f1d1d",
        "rgb(16, 228, 217)": "#00796f",
        "rgb(7, 75, 7)": "#166534",
        "rgb(255, 60, 0)": "#b93800"
    };
    const textColor = lightThemeTextColors[color] || "#7f1d1d";
    document.documentElement.style.setProperty(
        "--color-tema-texto",
        textColor
    );
    document.documentElement.style.setProperty("--color-tema-claro", textColor);
    document.querySelectorAll("#colorMenu [data-theme-color]").forEach(function (button) {
        button.setAttribute("aria-pressed", String(button.dataset.themeColor === color));
    });

    // Cambia el color del borde
    let navbar = document.querySelector(".navbar-custom");
    if (navbar) {
        navbar.style.borderBottom = `0.2px solid ${color}`;
    }


    //cambia el color del border del footer
    let footer = document.querySelector(".footer");
    if (footer) {
        footer.style.borderTop = `0.2px solid ${color}`;
    }

    let button=document.querySelector(".button_lg");
    if(button){
        button.style.backgroundColor =color;
    }
    let logo = document.getElementById("cambio-logo"); 
    let footerLogo = document.getElementById("footer-cambio-logo");
    let logoSrc;
    if (logo) {
        switch (color) {
            case "rgb(99, 6, 6)": 
                logo.src = "public/img/imagenes/logoparafondonegro-removebg-preview.png";
                logoSrc = "public/img/imagenes/logoparafondonegro-removebg-preview.png";
                break;
            case "rgb(16, 228, 217)": 
                logo.src = "public/img/imagenes/log2-removebg-preview.png";
                logoSrc = "public/img/imagenes/log2-removebg-preview.png";
                break;
            case "rgb(7, 75, 7)": 
                logo.src = "public/img/imagenes/log4-removebg-preview.png";
                logoSrc = "public/img/imagenes/log4-removebg-preview.png";
                break;
            case "rgb(255, 60, 0)": 
                logo.src = "public/img/imagenes/logo3-removebg-preview.png";
                logoSrc = "public/img/imagenes/logo3-removebg-preview.png";
                break;
            default:
                logo.src = "public/img/imagenes/logoparafondonegro-removebg-preview.png"; // Logo por defecto
                logoSrc = "public/img/imagenes/logoparafondonegro-removebg-preview.png";
        }
    }
    if (footerLogo && logoSrc) {
        footerLogo.src = logoSrc;
    }
    // cambia el color del boton de regreso al menu
    let backToTopBtn = document.querySelector("#backToTopBtn");
    if (backToTopBtn) {
        backToTopBtn.style.backgroundColor = color;
    }

   // Cambia el color de la barra de desplazamiento (scrollbar)
    let styleTag = document.getElementById("dynamic-scrollbar-style");
    
    if (!styleTag) {
        styleTag = document.createElement("style");
        styleTag.id = "dynamic-scrollbar-style";
        document.head.appendChild(styleTag);
    }

    styleTag.innerHTML = `
        ::-webkit-scrollbar-thumb {
            background-color: ${color} !important;
            border-radius: 15px;
        }
    `;
    // cambia color de btn -contacto
    let button2 = document.querySelector(".button2");
    if (button2) {
        button2.style.backgroundColor = color;
    }
     // 🔥 Cambia el color del subrayado (.subrayado1::after)
     document.documentElement.style.setProperty("--color-subrayado", color);

}

document.addEventListener("DOMContentLoaded", function () {
    const galleryItems = Array.from(document.querySelectorAll(".project-gallery-item"));

    if (!galleryItems.length) {
        return;
    }

    const lightbox = document.createElement("div");
    lightbox.className = "project-lightbox";
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "Galería de imágenes del portafolio");
    lightbox.innerHTML = `
        <button class="project-lightbox-close" type="button" aria-label="Cerrar galería">&times;</button>
        <button class="project-lightbox-prev" type="button" aria-label="Imagen anterior">&#8249;</button>
        <div class="project-lightbox-content">
            <img class="project-lightbox-image" src="" alt="">
            <span class="project-lightbox-caption"></span>
        </div>
        <button class="project-lightbox-next" type="button" aria-label="Imagen siguiente">&#8250;</button>
    `;
    document.body.appendChild(lightbox);

    const image = lightbox.querySelector(".project-lightbox-image");
    const caption = lightbox.querySelector(".project-lightbox-caption");
    let activeIndex = 0;
    let activeGalleryItems = galleryItems;

    function showImage(index) {
        activeIndex = (index + activeGalleryItems.length) % activeGalleryItems.length;
        const item = activeGalleryItems[activeIndex];
        image.src = item.dataset.full;
        image.alt = item.querySelector("img").alt;
        caption.textContent = item.dataset.caption;
    }

    function openLightbox(index) {
        const selectedItem = galleryItems[index];
        const selectedGallery = selectedItem.closest(".project-gallery");
        activeGalleryItems = Array.from(selectedGallery.querySelectorAll(".project-gallery-item"));
        showImage(activeGalleryItems.indexOf(selectedItem));
        lightbox.classList.add("is-open");
        document.body.style.overflow = "hidden";
        lightbox.querySelector(".project-lightbox-close").focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        document.body.style.overflow = "";
    }

    galleryItems.forEach(function (item, index) {
        item.addEventListener("click", function () {
            openLightbox(index);
        });
    });

    document.querySelectorAll("#projects .project-icon").forEach(function (icon) {
        const project = icon.closest(".project-item");
        const firstImage = project && project.querySelector(".project-gallery-item");

        if (!firstImage) {
            return;
        }

        icon.setAttribute("role", "button");
        icon.setAttribute("tabindex", "0");
        icon.setAttribute("aria-label", "Abrir galería del proyecto");
        icon.style.cursor = "pointer";

        function openProjectGallery() {
            openLightbox(galleryItems.indexOf(firstImage));
        }

        icon.addEventListener("click", openProjectGallery);
        icon.addEventListener("keydown", function (event) {
            if (event.key === "Enter" || event.key === " ") {
                event.prevent();
                openProjectGallery();
            }
        });
    });

    document.querySelectorAll("#projects .project-gallery-open").forEach(function (button) {
        const project = button.closest(".project-item");
        const firstImage = project && project.querySelector(".project-gallery-item");

        if (!firstImage) {
            button.hidden = true;
            return;
        }

        button.addEventListener("click", function () {
            openLightbox(galleryItems.indexOf(firstImage));
        });
    });

    lightbox.querySelector(".project-lightbox-close").addEventListener("click", closeLightbox);
    lightbox.querySelector(".project-lightbox-prev").addEventListener("click", function () {
        showImage(activeIndex - 1);
    });
    lightbox.querySelector(".project-lightbox-next").addEventListener("click", function () {
        showImage(activeIndex + 1);
    });

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (!lightbox.classList.contains("is-open")) {
            return;
        }
        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            showImage(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
            showImage(activeIndex + 1);
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("whatsapp-contact-form");
    const formStatus = document.getElementById("contact-form-status");

    if (!contactForm) {
        return;
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const nombre = String(formData.get("nombre")).trim();
        const email = String(formData.get("email")).trim();
        const asunto = String(formData.get("asunto")).trim();
        const mensaje = String(formData.get("mensaje")).trim();

        const text = [
            "Hola Edgar, quiero comunicarme contigo.",
            "",
            `Nombre: ${nombre}`,
            `Email: ${email}`,
            `Asunto: ${asunto}`,
            `Mensaje: ${mensaje}`
        ].join("\n");

        const whatsappUrl = `https://wa.me/51981902522?text=${encodeURIComponent(text)}`;
        const whatsappWindow = window.open(whatsappUrl, "_blank");

        if (whatsappWindow) {
            whatsappWindow.opener = null;
            formStatus.textContent = "WhatsApp se abrió con tu mensaje. Envíalo allí para completar el contacto; te responderé en menos de 24 horas.";
            formStatus.hidden = false;
            return;
        }

        window.location.assign(whatsappUrl);
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const typingText = document.querySelector(".typing-text");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!typingText || reducedMotion.matches) {
        return;
    }

    const phrases = typingText.dataset.phrases.split("|");
    const typingSpeed = 130;
    const deletingSpeed = 90;
    const phrasePause = 1800;
    let phraseIndex = 0;
    let characterIndex = phrases[0].length;
    let isDeleting = true;

    function typeNextCharacter() {
        if (reducedMotion.matches) {
            typingText.textContent = phrases[0];
            return;
        }

        const phrase = phrases[phraseIndex];
        typingText.textContent = phrase.slice(0, characterIndex);

        if (isDeleting) {
            characterIndex -= 1;
            if (characterIndex < 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                characterIndex = 0;
            }
            window.setTimeout(typeNextCharacter, deletingSpeed);
            return;
        }

        characterIndex += 1;
        if (characterIndex > phrases[phraseIndex].length) {
            isDeleting = true;
            window.setTimeout(typeNextCharacter, phrasePause);
            return;
        }

        window.setTimeout(typeNextCharacter, typingSpeed);
    }

    window.setTimeout(typeNextCharacter, phrasePause);
});

document.addEventListener("DOMContentLoaded", function () {
    const root = document.documentElement;
    const aboutSection = document.getElementById("SobreMi");
    const mockupSection = document.getElementById("Mockup");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!aboutSection || !mockupSection || reducedMotion.matches) {
        return;
    }

    let animationFrame = null;

    function updateAmbientGlow() {
        animationFrame = null;
        const scrollY = window.scrollY;
        const start = aboutSection.getBoundingClientRect().top + scrollY - window.innerHeight;
        const end = mockupSection.getBoundingClientRect().bottom + scrollY;
        const rawProgress = (scrollY - start) / (end - start);
        const progress = Math.max(0, Math.min(1, rawProgress));
        const fade = Math.min(1, progress / 0.08, (1 - progress) / 0.08);

        root.style.setProperty("--ambient-glow-x", `${12 + progress * 76}%`);
        root.style.setProperty("--ambient-glow-y", `${18 + progress * 64}%`);
        root.style.setProperty(
            "--ambient-glow-opacity",
            rawProgress >= 0 && rawProgress <= 1 ? String(0.72 * fade) : "0"
        );
    }

    function scheduleAmbientGlowUpdate() {
        if (animationFrame === null) {
            animationFrame = window.requestAnimationFrame(updateAmbientGlow);
        }
    }

    window.addEventListener("scroll", scheduleAmbientGlowUpdate, { passive: true });
    window.addEventListener("resize", scheduleAmbientGlowUpdate);
    updateAmbientGlow();
});

document.addEventListener("DOMContentLoaded", function () {
    const carousel = document.querySelector(".mockup-carousel");
    const track = carousel && carousel.querySelector(".mockup-carousel-track");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!carousel || !track || reducedMotion.matches) {
        return;
    }

    const faces = Array.from(track.children);
    const slideCount = faces.length;
    if (slideCount < 2) {
        return;
    }

    const rotationStep = 360 / slideCount;
    let rotation = 0;
    let intervalId = null;
    let isVisible = false;
    let isDragging = false;
    let dragStartX = 0;
    let rotationAtDragStart = 0;

    function updateOrbit() {
        faces.forEach(function (face, index) {
            const angle = index * rotationStep + rotation;
            const radians = angle * Math.PI / 180;
            const frontness = (Math.cos(radians) + 1) / 2;
            face.style.setProperty("--orbit-angle", `${angle}deg`);
            face.style.setProperty("--orbit-counter-angle", `${-angle}deg`);
            face.style.setProperty("--orbit-scale", (0.82 + frontness * 0.18).toFixed(3));
            face.style.setProperty("--orbit-brightness", (0.76 + frontness * 0.24).toFixed(3));
            face.style.setProperty("--orbit-opacity", (0.76 + frontness * 0.24).toFixed(3));
        });
    }

    function syncRotation() {
        const shouldRotate = isVisible && !document.hidden && !isDragging;

        if (shouldRotate && intervalId === null) {
            intervalId = window.setInterval(function () {
                rotation -= rotationStep;
                updateOrbit();
            }, 4200);
        } else if (!shouldRotate && intervalId !== null) {
            window.clearInterval(intervalId);
            intervalId = null;
        }
    }

    carousel.addEventListener("pointerdown", function (event) {
        if (event.button !== 0 || !event.isPrimary) {
            return;
        }

        isDragging = true;
        dragStartX = event.clientX;
        rotationAtDragStart = rotation;
        carousel.classList.add("is-dragging");
        carousel.setPointerCapture(event.pointerId);
        syncRotation();
        event.preventDefault();
    });

    carousel.addEventListener("pointermove", function (event) {
        if (!isDragging) {
            return;
        }

        rotation = rotationAtDragStart + (event.clientX - dragStartX) * 0.6;
        updateOrbit();
    });

    function finishDragging() {
        if (!isDragging) {
            return;
        }

        isDragging = false;
        carousel.classList.remove("is-dragging");
        rotation = Math.round(rotation / rotationStep) * rotationStep;
        updateOrbit();
        syncRotation();
    }

    carousel.addEventListener("pointerup", finishDragging);
    carousel.addEventListener("pointercancel", finishDragging);
    carousel.addEventListener("lostpointercapture", finishDragging);

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(function (entries) {
            isVisible = entries[0].isIntersecting;
            syncRotation();
        }, { threshold: 0.2 });
        observer.observe(carousel);
    } else {
        isVisible = true;
    }

    updateOrbit();
    document.addEventListener("visibilitychange", syncRotation);
    syncRotation();
});
