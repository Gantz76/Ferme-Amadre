document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Scrolled State
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Intersection Observer for Fade-in Animations
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // 3. Inject Images into Gallery & set Hero background
    const imagesList = [
        "WhatsApp Image 2026-04-17 at 14.43.42 (1).jpeg",
        "WhatsApp Image 2026-04-17 at 14.43.42.jpeg",
        "WhatsApp Image 2026-04-17 at 14.44.39.jpeg",
        "WhatsApp Image 2026-04-17 at 14.44.42.jpeg",
        "WhatsApp Image 2026-04-17 at 14.44.43.jpeg",
        "WhatsApp Image 2026-04-17 at 14.55.42.jpeg",
        "WhatsApp Image 2026-04-17 at 14.55.43 (1).jpeg",
        "WhatsApp Image 2026-04-17 at 14.55.43.jpeg",
        "WhatsApp Image 2026-04-17 at 15.18.26.jpeg",
        "forage.jpeg"
    ];

    const galleryGrid = document.getElementById('gallery-grid');
    const heroOverlay = document.querySelector('.hero-overlay');

    // Set the new uploaded image as the hero background
    heroOverlay.style.backgroundImage = `url('assets/images/hero.jpg')`;

    imagesList.forEach((filename, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item fade-in';
        item.style.transitionDelay = `${(index % 3) * 0.1}s`;

        const img = document.createElement('img');
        img.src = `assets/images/${encodeURI(filename)}`;
        img.alt = `Vue du domaine ${index + 1}`;
        img.loading = "lazy";

        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';
        
        const caption = document.createElement('span');
        caption.innerText = 'Découvrir la vue';
        
        overlay.appendChild(caption);
        item.appendChild(img);
        item.appendChild(overlay);

        galleryGrid.appendChild(item);
        
        // Let the observer animate the new gallery items
        appearOnScroll.observe(item);

        // Lightbox logic for each image
        item.addEventListener('click', () => {
            const lightbox = document.getElementById('lightbox');
            const lightboxImg = document.getElementById('lightbox-img');
            lightboxImg.src = img.src;
            lightbox.classList.add('active');
        });
    });

    // Close Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.querySelector('.lightbox-close');

    if (lightbox && lightboxClose) {
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        // Close on background click
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });

        // Close on escape key press
        document.addEventListener('keydown', (e) => {
            if (e.key === "Escape" && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
            }
        });
    }
});
