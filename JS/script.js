document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('#main-header');
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-links');
    
    // Crear overlay para el menú móvil
    const overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);

    // 1. Efecto Glassmorphism al Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Menú Móvil Toggle con Overlay
    mobileBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        overlay.classList.toggle('active');
        document.body.classList.toggle('menu-open');
        
        // Cambiar icono
        const icon = mobileBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'ph ph-x';
        } else {
            icon.className = 'ph ph-list';
        }
    });
    
    // Cerrar menú al hacer click en overlay
    overlay.addEventListener('click', () => {
        navMenu.classList.remove('active');
        overlay.classList.remove('active');
        document.body.classList.remove('menu-open');
        mobileBtn.querySelector('i').className = 'ph ph-list';
    });

    // 3. Smooth Scroll Mejorado
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
                
                // Cerrar menú móvil al hacer click
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
                mobileBtn.querySelector('i').className = 'ph ph-list';
            }
        });
    });

    // 4. Animaciones de entrada con Intersection Observer
    const observerOptions = { threshold: 0.15 };
    const revealElements = document.querySelectorAll('.service-card, .text-block, .image-wrapper, .project-item, .cert-badge, .team-featured, .team-card-small');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s cubic-bezier(0.2, 1, 0.3, 1)";
        revealObserver.observe(el);
    });

    // Clase para activar la animación
    document.styleSheets[0].insertRule(`
        .revealed { opacity: 1 !important; transform: translateY(0) !important; }
    `, 0);
});