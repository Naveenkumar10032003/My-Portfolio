// Dynamic Interactions & Active Link Highlight
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    // Smooth Scrolling & Navigation Sync
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Navbar Toggle Setup
    const menuBtn = document.querySelector('.menu-btn');
    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            console.log("Navigation responsive engine running smoothly.");
        });
    }

    // --- Interactive Gallery Logic ---
    const galleryContainer = document.querySelector('.interactive-gallery-container');
    if (galleryContainer) {
        const images = galleryContainer.querySelectorAll('img');
        const displayImg = document.getElementById('gallery-display');
        let index = 0;

        galleryContainer.addEventListener('click', () => {
            index = (index + 1) % images.length;
            displayImg.style.opacity = '0.3';
            
            setTimeout(() => {
                displayImg.src = images[index].getAttribute('src');
                displayImg.style.opacity = '1';
            }, 120);
        });
    }
});