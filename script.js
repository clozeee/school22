// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeAccessibility();
    initializeMobileMenu();
    initializeQuestionForm();
    initializeContactForm();
    initializeSchedule();
});

// Accessibility Functions
function initializeAccessibility() {
    const accessibilityToggle = document.getElementById('accessibility-toggle');
    const accessibilityPanel = document.getElementById('accessibility-panel');
    const fontSizeSlider = document.getElementById('font-size-slider');
    const lineSpacingSlider = document.getElementById('line-spacing-slider');
    const highContrastToggle = document.getElementById('high-contrast-toggle');
    const invertColorsToggle = document.getElementById('invert-colors-toggle');

    let isAccessibilityEnabled = false;

    // Toggle accessibility panel
    if (accessibilityToggle) {
        accessibilityToggle.addEventListener('click', function() {
            isAccessibilityEnabled = !isAccessibilityEnabled;
            
            if (isAccessibilityEnabled) {
                accessibilityPanel.classList.remove('hidden');
                accessibilityToggle.innerHTML = '<i class="fas fa-eye"></i>';
            } else {
                accessibilityPanel.classList.add('hidden');
                accessibilityToggle.innerHTML = '<i class="fas fa-eye-slash"></i>';
                // Reset all accessibility settings
                resetAccessibilitySettings();
            }
        });
    }

    // Font size control
    if (fontSizeSlider) {
        fontSizeSlider.addEventListener('input', function() {
            document.documentElement.style.setProperty('--font-size-multiplier', this.value);
        });
    }

    // Line spacing control
    if (lineSpacingSlider) {
        lineSpacingSlider.addEventListener('input', function() {
            document.documentElement.style.setProperty('--line-height-multiplier', this.value);
        });
    }

    // High contrast toggle
    if (highContrastToggle) {
        highContrastToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('high-contrast');
            } else {
                document.body.classList.remove('high-contrast');
            }
        });
    }

    // Invert colors toggle
    if (invertColorsToggle) {
        invertColorsToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('invert-colors');
            } else {
                document.body.classList.remove('invert-colors');
            }
        });
    }
}

function resetAccessibilitySettings() {
    // Reset CSS variables
    document.documentElement.style.setProperty('--font-size-multiplier', '1');
    document.documentElement.style.setProperty('--line-height-multiplier', '1.5');
    
    // Reset form controls
    const fontSizeSlider = document.getElementById('font-size-slider');
    const lineSpacingSlider = document.getElementById('line-spacing-slider');
    const highContrastToggle = document.getElementById('high-contrast-toggle');
    const invertColorsToggle = document.getElementById('invert-colors-toggle');
    
    if (fontSizeSlider) fontSizeSlider.value = 1;
    if (lineSpacingSlider) lineSpacingSlider.value = 1.5;
    if (highContrastToggle) highContrastToggle.checked = false;
    if (invertColorsToggle) invertColorsToggle.checked = false;
    
    // Remove classes
    document.body.classList.remove('high-contrast', 'invert-colors');
}

// Mobile Menu Functions
function initializeMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const mobileMenuPanel = document.getElementById('mobile-menu-panel');
    const mobileMenuClose = document.getElementById('mobile-menu-close');
    const mobileMenuOverlay = document.querySelector('.mobile-menu-overlay');

    const menuData = {
        about: {
            title: 'О НАС',
            links: [
                { text: 'О школе', href: 'about.html' },
                { text: 'Администрация', href: 'admin.html' },
                { text: 'Педагогический состав', href: 'teachers.html' },
                { text: 'Профильные направления', href: 'profpage.html' },
                { text: 'Наши классы', href: 'ourclass.html' },
                { text: 'Достижения и победы', href: 'achivments.html' }
            ]
        },
        parents: {
            title: 'РОДИТЕЛЯМ',
            links: [
                { text: 'Правила приема, перевода, отчисления', href: 'rules.html' },
                { text: 'Обеспечение учащегося учебниками', href: 'books.html' },
                { text: 'Детям с ограниченными возможностями здоровья', href: 'disabilities.html' },
                { text: 'Все материалы', href: 'materials.html' },
                { text: 'Новости Минпросвещения России', href: 'newsmin.html' },
                { text: 'Мероприятия', href: 'events.html' },
                { text: 'Новости', href: 'news.html' },
                { text: 'Каникулы', href: 'weekend.html' },
                { text: 'Секции и кружки', href: 'hobbies.html' }
            ]
        },
        students: {
            title: 'УЧАЩИМСЯ',
            links: [
                { text: 'Расписание, учебные периоды, каникулы', href: 'schedule.html' },
                { text: 'Государственная итоговая аттестация', href: 'govermentexam.html' },
                { text: 'Олимпиады, конкурсы и конференции', href: 'olimp.html' },
                { text: 'Библиотека', href: 'library.html' },
                { text: 'Совет учащихся', href: 'council.html' }
            ]
        },
        teachers: {
            title: 'ПЕДАГОГАМ',
            links: [
                { text: 'Методическая работа', href: 'methodwork.html' },
                { text: 'Рабочие программы', href: 'programwork.html' },
                { text: 'Профориентационная работа', href: 'profwork.html' },
                { text: 'Система оценки качества образования', href: 'edquality.html' },
                { text: 'Аттестация педагогических работников', href: 'certifstaff.html' }
            ]
        },
        education: {
            title: 'ДОП. ОБРАЗОВАНИЕ',
            links: [
                { text: 'Услуги и сервисы', href: 'services.html' },
                { text: 'Центр "Точка роста"', href: 'highpoint.html' },
                { text: 'Кружки и секции', href: 'clubs.html' },
                { text: 'Дополнительные занятия', href: 'addclass.html' }
            ]
        },
        projects: {
            title: 'ПРОЕКТЫ',
            links: [
                { text: 'Национальные проекты', href: 'nacproject.html' },
                { text: 'Проекты школы', href: 'events.html' },
                { text: 'Партнерства', href: 'partnerships.html' }
            ]
        }
    };

    function openMenu(menuId) {
        const menu = menuData[menuId];
        if (!menu) return;

        const menuTitle = document.getElementById('mobile-menu-title');
        const menuList = document.getElementById('mobile-menu-list');

        menuTitle.textContent = menu.title;
        menuList.innerHTML = menu.links.map(link =>
            `<a href="${link.href}">${link.text}</a>`
        ).join('');

        mobileMenuPanel.classList.add('open');
    }

    function closeMenu() {
        mobileMenuPanel.classList.remove('open');
    }

    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isOpen = !mobileNav.classList.contains('hidden');

            if (isOpen) {
                mobileNav.classList.add('hidden');
                mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            } else {
                mobileNav.classList.remove('hidden');
                mobileMenuToggle.innerHTML = '<i class="fas fa-times"></i>';
            }
        });
    }

    const navButtons = document.querySelectorAll('.mobile-nav-btn');
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const menuId = this.getAttribute('data-menu-id');
            openMenu(menuId);
        });
    });

    if (mobileMenuClose) {
        mobileMenuClose.addEventListener('click', closeMenu);
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', closeMenu);
    }

    const menuList = document.getElementById('mobile-menu-list');
    if (menuList) {
        menuList.addEventListener('click', function(e) {
            if (e.target.tagName === 'A') {
                closeMenu();
            }
        });
    }
}

// Question Form Functions
function initializeQuestionForm() {
    const questionToggle = document.getElementById('question-toggle');
    const questionFormContainer = document.getElementById('question-form-container');
    const questionForm = document.getElementById('question-form');

    if (questionToggle && questionFormContainer) {
        questionToggle.addEventListener('click', function() {
            const isOpen = questionFormContainer.classList.contains('show');
            
            if (isOpen) {
                questionFormContainer.classList.remove('show');
                questionToggle.innerHTML = 'Открыть форму <i class="fas fa-chevron-down"></i>';
            } else {
                questionFormContainer.classList.add('show');
                questionToggle.innerHTML = 'Скрыть форму <i class="fas fa-chevron-up"></i>';
            }
        });
    }

    if (questionForm) {
        questionForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Log form data (in real application, this would be sent to server)
            console.log('Question form submitted:', data);
            
            // Show success message
            alert('Спасибо! Ваш вопрос отправлен.');
            
            // Reset form
            this.reset();
            
            // Close form
            questionFormContainer.classList.remove('show');
            questionToggle.innerHTML = 'Открыть форму <i class="fas fa-chevron-down"></i>';
        });
    }
}

// Contact Form Functions
function initializeContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = {};
            for (let [key, value] of formData.entries()) {
                data[key] = value;
            }
            
            // Log form data (in real application, this would be sent to server)
            console.log('Contact form submitted:', data);
            
            // Show success message
            alert('Спасибо! Ваше сообщение отправлено.');
            
            // Reset form
            this.reset();
        });
    }
}

// Schedule Functions
function initializeSchedule() {
    const classButtons = document.querySelectorAll('.class-btn');
    const scheduleContainers = document.querySelectorAll('[id^="schedule-"]');

    // Initialize: hide all schedules except the active one
    const activeButton = document.querySelector('.class-btn.active');
    if (activeButton) {
        const activeClass = activeButton.getAttribute('data-class');
        scheduleContainers.forEach(container => {
            if (container.id === `schedule-${activeClass}`) {
                container.style.display = 'flex';
                container.classList.remove('hidden');
            } else {
                container.style.display = 'none';
                container.classList.add('hidden');
            }
        });
    }

    classButtons.forEach(button => {
        button.addEventListener('click', function() {
            const selectedClass = this.getAttribute('data-class');
            
            // Update active button
            classButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide schedule containers
            scheduleContainers.forEach(container => {
                if (container.id === `schedule-${selectedClass}`) {
                    container.style.display = 'flex';
                    container.classList.remove('hidden');
                } else {
                    container.style.display = 'none';
                    container.classList.add('hidden');
                }
            });
        });
    });
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll for anchor links
document.addEventListener('click', function(e) {
    if (e.target.matches('a[href^="#"]')) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
});

// Handle window resize for responsive behavior
window.addEventListener('resize', debounce(function() {
    // Close mobile menu on desktop
    if (window.innerWidth >= 768) {
        const mobileNav = document.getElementById('mobile-nav');
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        
        if (mobileNav && mobileMenuToggle) {
            mobileNav.classList.add('hidden');
            mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
}, 250));

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        if (!img.complete) {
            img.style.opacity = '0';
            img.style.transition = 'opacity 0.3s ease-in-out';
            
            img.addEventListener('load', function() {
                this.style.opacity = '1';
            });
        }
    });
});

// Add hover effects for interactive elements
document.addEventListener('DOMContentLoaded', function() {
    // Add ripple effect to buttons
    const buttons = document.querySelectorAll('button, .quick-access-item, .news-item');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background-color: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    button, .quick-access-item, .news-item {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);