*/

// ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && href !== '#!') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// ===== FORM VALIDATION AND SUBMISSION =====

// Enrollment Form
const enrollmentForm = document.getElementById('enrollmentForm');
if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!enrollmentForm.checkValidity()) {
            e.stopPropagation();
            enrollmentForm.classList.add('was-validated');
            return;
        }

        // Get form values
        const formData = {
            parentName: document.getElementById('parentName').value,
            parentEmail: document.getElementById('parentEmail').value,
            parentPhone: document.getElementById('parentPhone').value,
            childName: document.getElementById('childName').value,
            childAge: document.getElementById('childAge').value,
            program: document.getElementById('program').value,
            startDate: document.getElementById('startDate').value,
            tourDate: document.getElementById('tourDate').value,
            message: document.getElementById('message').value
        };

        // Log to console (in production, this would be sent to a server)
        console.log('Enrollment Inquiry Submitted:', formData);

        // Show success message
        document.getElementById('formSuccess').style.display = 'block';
        
        // Reset form
        enrollmentForm.reset();
        enrollmentForm.classList.remove('was-validated');

        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('formSuccess').style.display = 'none';
        }, 5000);

        // Scroll to success message
        document.getElementById('formSuccess').scrollIntoView({ behavior: 'smooth' });
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!contactForm.checkValidity()) {
            e.stopPropagation();
            contactForm.classList.add('was-validated');
            return;
        }

        // Get form values
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('messageText').value
        };

        // Log to console
        console.log('Contact Form Submitted:', formData);

        // Show success message
        document.getElementById('contactFormSuccess').style.display = 'block';
        
        // Reset form
        contactForm.reset();
        contactForm.classList.remove('was-validated');

        // Hide success message after 5 seconds
        setTimeout(() => {
            document.getElementById('contactFormSuccess').style.display = 'none';
        }, 5000);

        // Scroll to success message
        document.getElementById('contactFormSuccess').scrollIntoView({ behavior: 'smooth' });
    });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = this.querySelector('input[type="email"]').value;
        
        // Log to console
        console.log('Newsletter Subscription:', email);

        // Show alert
        alert('Thank you for subscribing to our newsletter! We\'ll keep you updated with the latest news from Wanda School.');
        
        // Reset form
        newsletterForm.reset();
    });
}

// ===== GALLERY FILTER FUNCTIONALITY =====
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => {
                btn.classList.remove('active');
                btn.classList.remove('btn-primary');
                btn.classList.add('btn-outline-primary');
            });

            // Add active class to clicked button
            this.classList.add('active');
            this.classList.remove('btn-outline-primary');
            this.classList.add('btn-primary');

            // Get filter value
            const filterValue = this.getAttribute('data-filter');

            // Filter gallery items
            galleryItems.forEach(item => {
                if (filterValue === 'all') {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 10);
                } else {
                    const category = item.getAttribute('data-category');
                    if (category === filterValue) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                }
            });
        });
    });
}

// ===== LIGHTBOX FUNCTIONALITY =====
let currentImageIndex = 0;
const galleryImages = [];

// Collect all gallery images
document.querySelectorAll('.gallery-card img').forEach((img, index) => {
    galleryImages.push({
        src: img.src,
        alt: img.alt,
        caption: img.alt
    });
});

function openLightbox(index) {
    currentImageIndex = index;
    const modal = document.getElementById('lightboxModal');
    const img = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');
    
    if (modal && img && galleryImages[index]) {
        modal.style.display = 'block';
        img.src = galleryImages[index].src;
        caption.textContent = galleryImages[index].caption;
        document.body.style.overflow = 'hidden';
    }
}

function closeLightbox() {
    const modal = document.getElementById('lightboxModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function changeLightboxImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }
    
    const img = document.getElementById('lightboxImage');
    const caption = document.getElementById('lightboxCaption');
    
    if (img && galleryImages[currentImageIndex]) {
        img.src = galleryImages[currentImageIndex].src;
        caption.textContent = galleryImages[currentImageIndex].caption;
    }
}

// Close lightbox when clicking outside the image
const lightboxModal = document.getElementById('lightboxModal');
if (lightboxModal) {
    lightboxModal.addEventListener('click', function(e) {
        if (e.target === this) {
            closeLightbox();
        }
    });
}

// Keyboard navigation for lightbox
document.addEventListener('keydown', function(e) {
    const modal = document.getElementById('lightboxModal');
    if (modal && modal.style.display === 'block') {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeLightboxImage(-1);
        } else if (e.key === 'ArrowRight') {
            changeLightboxImage(1);
        }
    }
});

// ===== ANIMATION ON SCROLL =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.program-card, .news-card, .testimonial-card, .team-card, .feature-box, .activity-card');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(element);
    });
});

// ===== EMAIL VALIDATION =====
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// ===== PHONE VALIDATION =====
function validatePhone(phone) {
    const re = /^(\+254|0)[0-9]{9}$/;
    return re.test(phone.replace(/\s/g, ''));
}

// Apply custom validation to forms
document.querySelectorAll('input[type="email"]').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            this.setCustomValidity('Please enter a valid email address');
        } else {
            this.setCustomValidity('');
        }
    });
});

document.querySelectorAll('input[type="tel"]').forEach(input => {
    input.addEventListener('blur', function() {
        if (this.value && !validatePhone(this.value)) {
            this.setCustomValidity('Please enter a valid Kenyan phone number (e.g., +254712345678)');
        } else {
            this.setCustomValidity('');
        }
    });
});

// ===== LOADING ANIMATION =====
window.addEventListener('load', function() {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== BACK TO TOP BUTTON (Optional Enhancement) =====
// Create back to top button
const backToTopButton = document.createElement('button');
backToTopButton.innerHTML = '<i class="fas fa-arrow-up"></i>';
backToTopButton.className = 'back-to-top';
backToTopButton.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    background: linear-gradient(135deg, #007BFF, #28A745);
    color: white;
    border: none;
    cursor: pointer;
    display: none;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    box-shadow: 0 4px 12px rgba(0,0,0,0.2);
    z-index: 1000;
    transition: all 0.3s ease;
`;

document.body.appendChild(backToTopButton);

// Show/hide back to top button
window.addEventListener('scroll', function() {
    if (window.scrollY > 300) {
        backToTopButton.style.display = 'flex';
    } else {
        backToTopButton.style.display = 'none';
    }
});

// Scroll to top on click
backToTopButton.addEventListener('click', function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect for back to top button
backToTopButton.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px)';
    this.style.boxShadow = '0 6px 16px rgba(0,0,0,0.3)';
});

backToTopButton.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0)';
    this.style.boxShadow = '0 4px 12px rgba(0,0,0,0.2)';
});

// ===== CONSOLE MESSAGE =====
console.log('%cWanda School Website', 'color: #007BFF; font-size: 24px; font-weight: bold;');
console.log('%c"Anchored in Christ, Learning for Life"', 'color: #28A745; font-size: 16px; font-style: italic;');
console.log('%cWebsite developed with ❤️ for Wanda School', 'color: #FFD700; font-size: 14px;');
console.log('For inquiries: info@wandasschool.co.ke | +254 757 925 845');

/*
===============================================
END OF JAVASCRIPT FILE
===============================================

INSTRUCTIONS FOR USE:
1. Save all HTML files in the root directory
2. Create a 'css' folder and save main.css inside it
3. Create a 'js' folder and save main.js inside it
4. Create an 'images' folder and add the following placeholder images:
   - logo.png (School logo with colorful design)
   - hero-home.jpg (Children playing in colorful classroom)
   - hero-about.jpg (School building exterior)
   - hero-programs.jpg (Children in learning activities)
   - hero-admissions.jpg (Happy parent and child)
   - hero-gallery.jpg (Collage of school activities)
   - hero-blog.jpg (Children reading books)
   - hero-contact.jpg (School entrance)
   - gallery-1.jpg to gallery-12.jpg (Various school activities)
   - team-1.jpg to team-4.jpg (Staff photos)
   - blog-1.jpg to blog-5.jpg (Blog post images)

5. Open index.html in a web browser to view the website
6. All forms are fully functional with validation
7. Gallery filter and lightbox work seamlessly
8. Site is fully responsive and SEO-optimized

FEATURES INCLUDED:
✓ 7 complete HTML pages with consistent navigation
✓ Beautiful, modern design with vibrant colors
✓ Fully responsive (mobile, tablet, desktop)
✓ Form validation and submission handling
✓ Interactive gallery with filter and lightbox
✓ Smooth scrolling and animations
✓ SEO-friendly structure with meta tags
✓ Accessibility features (alt text, ARIA labels)
✓ Social media integration
✓ Google Maps embed
✓ Blog with modal popups
✓ Accordion FAQs
✓ Back-to-top button
✓ Custom CSS styling
✓ Vanilla JavaScript (no heavy frameworks)

CUSTOMIZATION:
- Replace placeholder images with actual school photos
- Update Google Maps iframe with exact coordinates
- Customize colors in CSS :root variables
- Adjust fee structure as needed
- Add more blog posts by duplicating modal structure
- Connect forms to backend/email service in production

DEPLOYMENT:
- Upload all files maintaining folder structure
- Ensure all image paths are correct
- Test all forms and interactive features
- Verify mobile responsiveness
- Check page load times

For support or questions, contact: info@wandasschool.co.ke
*/

/*