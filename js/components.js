document.addEventListener('DOMContentLoaded', () => {
    const navbarContainer = document.getElementById('navbar-container');
    const footerContainer = document.getElementById('footer-container');

    if (navbarContainer) {
        navbarContainer.innerHTML = `
            <header class="navbar">
                <div class="nav-container">
                    <a href="index.html" class="nav-brand">IT<span>Student</span></a>
                    <ul class="nav-links">
                        <li><a href="index.html" class="nav-link">Home</a></li>
                        <li><a href="about.html" class="nav-link">Skills</a></li>
                        <li><a href="contact.html" class="nav-link">Contact</a></li>
                    </ul>
                    <button class="mobile-menu-btn" aria-label="Toggle Menu">
                        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </header>
        `;
        
        // Mobile menu toggle logic
        const menuBtn = navbarContainer.querySelector('.mobile-menu-btn');
        const navLinks = navbarContainer.querySelector('.nav-links');
        
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
        
        // Set active link based on current page
        const currentPath = window.location.pathname;
        const links = navbarContainer.querySelectorAll('.nav-link');
        links.forEach(link => {
            if (currentPath.endsWith(link.getAttribute('href')) || (currentPath.endsWith('/') && link.getAttribute('href') === 'index.html')) {
                link.classList.add('active-link');
            }
        });
    }

    if (footerContainer) {
        footerContainer.innerHTML = `
            <footer class="footer">
                <div class="footer-container">
                    <div class="footer-brand">
                        <a href="index.html" class="nav-brand">IT<span>Student</span></a>
                        <p>Empowering systems with reliable administration, server management, and Linux expertise.</p>
                    </div>
                    <div class="footer-socials">
                        <a href="https://linkedin.com" class="social-link" target="_blank" rel="noopener">LinkedIn</a>
                        <a href="https://github.com" class="social-link" target="_blank" rel="noopener">GitHub</a>
                        <a href="mailto:contact@example.com" class="social-link">Email</a>
                    </div>
                </div>
                <div class="footer-bottom">
                    <p>&copy; ${new Date().getFullYear()} IT Student Portfolio. All rights reserved.</p>
                </div>
            </footer>
        `;
    }
});
