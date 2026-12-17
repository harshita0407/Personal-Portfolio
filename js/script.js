const sections = document.querySelectorAll('.section');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

sections.forEach((section) => {
    section.classList.add('hidden');
    observer.observe(section);
});

const contactForm = document.querySelector('#contactForm');

contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    alert('Thank you! Your message has been received.');

    contactForm.reset();
});

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
    link.addEventListener('click', function () {

        navLinks.forEach((item) => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});
