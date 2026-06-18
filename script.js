// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Registration Form Handler
const registrationForm = document.getElementById('registrationForm');
const formMessage = document.getElementById('formMessage');

if (registrationForm) {
    registrationForm.addEventListener('submit', function (e) {
        e.preventDefault();

        // Get form data
        const formData = {
            fullname: document.getElementById('fullname').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            age: document.getElementById('age').value,
            education: document.getElementById('education').value,
            course: document.getElementById('course').value,
            address: document.getElementById('address').value,
            timestamp: new Date().toLocaleString()
        };

        // Save to localStorage
        let registrations = JSON.parse(localStorage.getItem('shakti_registrations')) || [];
        registrations.push(formData);
        localStorage.setItem('shakti_registrations', JSON.stringify(registrations));

        // Show success message
        formMessage.textContent = '✓ Registration Successful! We will contact you soon. Thank you!';
        formMessage.classList.add('success');
        formMessage.classList.remove('error');

        // Reset form
        registrationForm.reset();

        // Hide message after 5 seconds
        setTimeout(() => {
            formMessage.textContent = '';
            formMessage.classList.remove('success', 'error');
        }, 5000);

        // Optional: Send data to server via email (requires backend)
        console.log('Registration Data:', formData);
        sendRegistrationEmail(formData);
    });
}

// Send registration email function (for future backend integration)
function sendRegistrationEmail(formData) {
    // This function can be used to send data to your backend
    // Example using FormSubmit service (free service that sends emails)
    
    const emailData = new FormData();
    emailData.append('name', formData.fullname);
    emailData.append('email', formData.email);
    emailData.append('phone', formData.phone);
    emailData.append('course', formData.course);
    
    // You can integrate with services like:
    // 1. FormSubmit (https://formsubmit.co/)
    // 2. Formspree (https://formspree.io/)
    // 3. EmailJS (https://www.emailjs.com/)
    // For now, we just log the data
}

// Scroll Animation for Elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply observer to course cards
document.querySelectorAll('.course-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Apply observer to gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(20px)';
    item.style.transition = 'all 0.6s ease';
    observer.observe(item);
});

// Apply observer to testimonial cards
document.querySelectorAll('.testimonial-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.6s ease';
    observer.observe(card);
});

// Counter Animation
function animateCounter(element, target, duration = 2000) {
    let current = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// Active Navigation Link
window.addEventListener('scroll', () => {
    let current = '';
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active styling for navigation
const style = document.createElement('style');
style.textContent = `
    .nav-link.active {
        color: #ffd700 !important;
        border-bottom: 2px solid #ffd700;
    }
`;
document.head.appendChild(style);

// Form Validation
function validateForm() {
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    
    // Phone validation
    if (phone && !/^[0-9]{10}$/.test(phone.replace(/[\D]/g, ''))) {
        showError('Please enter a valid 10-digit phone number');
        return false;
    }
    
    // Email validation
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError('Please enter a valid email address');
        return false;
    }
    
    return true;
}

function showError(message) {
    formMessage.textContent = '✗ ' + message;
    formMessage.classList.add('error');
    formMessage.classList.remove('success');
    
    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.classList.remove('error');
    }, 3000);
}

// Phone number formatting
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) value = value.slice(0, 10);
        e.target.value = value;
    });
}

// Initialize AOS-like animations on page load
window.addEventListener('load', () => {
    document.querySelectorAll('.course-card, .gallery-item, .testimonial-card').forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});

console.log('Shakti Computer & Coaching Center Website Loaded Successfully!');
