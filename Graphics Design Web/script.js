document.addEventListener('DOMContentLoaded', () => {
    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });

            // Close mobile nav if open
            if (document.body.classList.contains('nav-open')) {
                document.body.classList.remove('nav-open');
                document.querySelector('.main-nav').classList.remove('active');
                document.querySelector('.nav-toggle').classList.remove('active');
            }
        });
    });

    // --- Mobile Navigation Toggle ---
    const navToggle = document.querySelector('.nav-toggle');
    const mainNav = document.querySelector('.main-nav');

    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('active');
        navToggle.classList.toggle('active');
        document.body.classList.toggle('nav-open'); // To prevent scrolling when nav is open
    });


    // --- Intersection Observer for Scroll Animations ---
    const animateOnScrollElements = document.querySelectorAll('.animate-on-scroll');

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add the 'active' class to trigger CSS animations
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated

                // If element has a delay class, ensure it applies when activated
                if (entry.target.classList.contains('delay-1')) entry.target.style.animationDelay = '0.2s';
                if (entry.target.classList.contains('delay-2')) entry.target.style.animationDelay = '0.4s';
                if (entry.target.classList.contains('delay-3')) entry.target.style.animationDelay = '0.6s';
                if (entry.target.classList.contains('delay-4')) entry.target.style.animationDelay = '0.8s';
                if (entry.target.classList.contains('delay-5')) entry.target.style.animationDelay = '1.0s';
                if (entry.target.classList.contains('delay-6')) entry.target.style.animationDelay = '1.2s';
            }
        });
    }, {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: '0px 0px -50px 0px' // Start animation a bit before reaching the viewport bottom
    });

    animateOnScrollElements.forEach(element => {
        observer.observe(element);
    });

    // --- Portfolio Category Filtering ---
    const categoryButtons = document.querySelectorAll('.category-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove 'active' from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            // Add 'active' to the clicked button
            button.classList.add('active');

            const selectedCategory = button.dataset.category;

            // Clear existing animation styles and hide/show
            let delay = 0;
            portfolioItems.forEach(item => {
                // Reset animation properties
                item.style.animation = 'none';
                item.offsetHeight; // Trigger reflow for animation reset
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px)';
                item.classList.remove('active'); // Remove observer active class

                if (selectedCategory === 'all' || item.dataset.category === selectedCategory) {
                    item.style.display = 'block'; // Or 'grid-item', based on your grid system
                    // Apply new animation with stagger
                    item.style.animation = `fadeInUp 0.6s ease-out ${delay}s forwards`;
                    delay += 0.1; // Stagger animation
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // --- Contact Form Submission (Example - needs backend for real functionality) ---
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); // Prevent default form submission

            alert('Thank you for your message! I will get back to you soon.');
            // In a real scenario, you would send this data to a server using Fetch API:
            /*
            fetch('/submit-form', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: document.getElementById('name').value,
                    email: document.getElementById('email').value,
                    subject: document.getElementById('subject').value, // Added subject field
                    message: document.getElementById('message').value,
                }),
            })
            .then(response => response.json())
            .then(data => {
                console.log('Success:', data);
                alert('Thank you for your message! I will get back to you soon.');
                contactForm.reset(); // Clear form fields
            })
            .catch((error) => {
                console.error('Error:', error);
                alert('There was an error sending your message. Please try again later.');
            });
            */
        });
    }
});