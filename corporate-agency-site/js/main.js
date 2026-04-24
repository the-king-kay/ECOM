/**
 * Main JavaScript for Corporate Agency Site
 */

document.addEventListener('DOMContentLoaded', () => {
    initSharedComponents();
    initStickyNavbar();
    initDarkMode();
    initAOS();
    initSmoothScroll();
});

function initSharedComponents() {
    const header = document.querySelector('header');
    const footer = document.querySelector('footer');

    if (header) {
        header.innerHTML = `
            <nav class="navbar navbar-expand-lg fixed-top">
                <div class="container">
                    <a class="navbar-brand" href="index.html">BEXON</a>
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav ms-auto align-items-center">
                            <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
                            <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle" href="#" data-bs-toggle="dropdown">Pages</a>
                                <ul class="dropdown-menu">
                                    <li><a class="dropdown-item" href="about.html">About Us</a></li>
                                    <li><a class="dropdown-item" href="contact.html">Contact</a></li>
                                </ul>
                            </li>
                            <li class="nav-item"><a class="nav-link" href="services.html">Services</a></li>
                            <li class="nav-item"><a class="nav-link" href="portfolio.html">Portfolio</a></li>
                            <li class="nav-item"><a class="nav-link" href="blog.html">Blog</a></li>
                            <li class="nav-item">
                                <a class="btn btn-primary ms-lg-3" href="contact.html">Let's Talk</a>
                            </li>
                            <li class="nav-item">
                                <div class="theme-toggle" id="theme-toggle">
                                    <i class="fas fa-moon"></i>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
        `;
    }

    if (footer) {
        footer.innerHTML = `
            <div class="container">
                <div class="row">
                    <div class="col-lg-4 mb-4">
                        <h4 class="text-white mb-4">BEXON</h4>
                        <p>Developing personalized customer journeys to increase satisfaction & loyalty of our expansion recognized by industry leaders.</p>
                        <div class="social-links mt-4">
                            <a href="#"><i class="fab fa-facebook-f"></i></a>
                            <a href="#"><i class="fab fa-twitter"></i></a>
                            <a href="#"><i class="fab fa-instagram"></i></a>
                            <a href="#"><i class="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    <div class="col-lg-2 mb-4">
                        <h5>Services</h5>
                        <ul>
                            <li><a href="service-details.html">Strategy</a></li>
                            <li><a href="service-details.html">Consulting</a></li>
                            <li><a href="service-details.html">Development</a></li>
                            <li><a href="service-details.html">Training</a></li>
                        </ul>
                    </div>
                    <div class="col-lg-2 mb-4">
                        <h5>Resources</h5>
                        <ul>
                            <li><a href="about.html">About Us</a></li>
                            <li><a href="contact.html">Contact</a></li>
                            <li><a href="blog.html">News</a></li>
                            <li><a href="#">Feedback</a></li>
                        </ul>
                    </div>
                    <div class="col-lg-4 mb-4">
                        <h5>Contact Info</h5>
                        <p><i class="fas fa-map-marker-alt me-2"></i> 993 Renner Burg, West Rond, MT 94251-030</p>
                        <p><i class="fas fa-phone-alt me-2"></i> +1 (009) 544-7818</p>
                        <p><i class="fas fa-envelope me-2"></i> info@bexon.com</p>
                    </div>
                </div>
                <div class="footer-bottom text-center">
                    <p>&copy; 2025 Bexon. All rights reserved.</p>
                </div>
            </div>
        `;
    }
}

function initStickyNavbar() {
    const nav = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('sticky');
        } else {
            nav.classList.remove('sticky');
        }
    });
}

function initDarkMode() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', () => {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        body.setAttribute('data-theme', newTheme);

        const icon = toggle.querySelector('i');
        if (newTheme === 'dark') {
            icon.classList.replace('fa-moon', 'fa-sun');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
        }
    });
}

function initAOS() {
    // Check if AOS is loaded
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true
        });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
}
