// TASK 4: 
const cityData = [
    { name: 'Astana', image: 'image/Astana.jpeg' },
    { name: 'Almaty', image: 'image/Almaty.jpeg' },
    { name: 'Shymkent', image: 'image/Shymkent.jpg' },
    { name: 'Kokshetau', image: 'image/Kokshetau.jpeg' },
    { name: 'Oral', image: 'image/Oral.jpeg' },
    { name: 'Kyzylorda', image: 'image/Kyzylorda.jpeg' },
    { name: 'Oskemen', image: 'image/Oskemen.jpeg' },
    { name: 'Semey', image: 'image/Semey.jpeg' },
    { name: 'Karganda', image: 'image/Karganda.jpeg' },
]; 

// TASK 6: 
const notificationSound = new Audio('notification.mp3'); 

function playNotificationSound() {
    notificationSound.currentTime = 0; 
    notificationSound.play().catch(error => {
        console.warn("Could not play sound (browser autoplay policy):", error);
    });
}


// TASK 7: 
function validateRegistrationForm(event) {
    const form = document.querySelector('.register-box form');
    if (!form) return true;

    const fullName = document.getElementById('fullname').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    let isValid = true;

    function displayError(inputElement, message) {
        let errorDiv = inputElement.nextElementSibling;
        if (!errorDiv || !errorDiv.classList.contains('error-message')) {
            errorDiv = document.createElement('div');
            errorDiv.classList.add('error-message');
            inputElement.parentNode.insertBefore(errorDiv, inputElement.nextSibling);
        }
        errorDiv.textContent = message;
        inputElement.classList.add('input-error');
        isValid = false;
    }

    function clearErrors() {
        document.querySelectorAll('.error-message').forEach(el => el.remove());
        document.querySelectorAll('.input-error').forEach(el => el.classList.remove('input-error'));
        isValid = true;
    }

    clearErrors();

    if (fullName === '') {
        displayError(document.getElementById('fullname'), 'Full name is required.');
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        displayError(document.getElementById('email'), 'Email is required.');
    } else if (!emailPattern.test(email)) {
        displayError(document.getElementById('email'), 'Invalid email format.');
    }

    if (password === '') {
        displayError(document.getElementById('password'), 'Password is required.');
    } else if (password.length < 6) {
        displayError(document.getElementById('password'), 'Password must be at least 6 characters.');
    }

    if (confirmPassword === '') {
        displayError(document.getElementById('confirm-password'), 'Confirm password is required.');
    } else if (password !== confirmPassword) {
        displayError(document.getElementById('confirm-password'), 'Passwords do not match.');
    }

    if (!isValid) {
        event.preventDefault(); 
        const registerButton = document.getElementById('register-btn');
        if (registerButton) {
            registerButton.classList.add('shake-animation'); // TASK 7: Add Animation
            
            setTimeout(() => {
                registerButton.classList.remove('shake-animation');
            }, 500); 
        }
    } else {
        alert('Registration successful!'); 
    }
}


function setupAccordion() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const content = header.nextElementSibling;
            const isContentVisible = content.style.maxHeight && content.style.maxHeight !== '0px';

            document.querySelectorAll('.accordion-content').forEach(c => {
                c.style.maxHeight = '0px';
                c.previousElementSibling.classList.remove('active');
            });

            if (!isContentVisible) {
                content.style.maxHeight = content.scrollHeight + 'px';
                header.classList.add('active');
            }
        });
    });
}


// TASK 6: 
function setupPopup() {
    const openButton = document.querySelector('.hero-buttons .btn-filled'); 
    const closeButton = document.getElementById('popup-close');
    const popupOverlay = document.getElementById('popup-overlay');
    const popupContent = document.querySelector('.popup-content');

    if (openButton) {
        openButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            playNotificationSound(); // TASK 6: Play sound on button click
            
            if (popupOverlay) {
                popupOverlay.style.display = 'flex';
                setTimeout(() => popupContent.classList.add('show'), 10); 
            }
        });
    }

    if (closeButton) {
        closeButton.addEventListener('click', () => {
             if (popupOverlay) {
                popupContent.classList.remove('show');
                setTimeout(() => popupOverlay.style.display = 'none', 300); 
             }
        });
    }

    if (popupOverlay) {
        popupOverlay.addEventListener('click', (e) => {
            if (e.target === popupOverlay) {
                popupContent.classList.remove('show');
                setTimeout(() => popupOverlay.style.display = 'none', 300); 
            }
        });
    }
}


function setupBackgroundColorChanger() {
    const button = document.getElementById('change-bg-btn');
    const targetElement = document.getElementById('main-services-content'); 
    
    const colors = ['#f9f9f9', '#e0f7fa', '#fff3e0', '#fce4ec', '#e8f5e9']; 

    let colorIndex = 0;

    function changeColor() {
        if (!targetElement) return;

        colorIndex = (colorIndex + 1) % colors.length;
        targetElement.style.backgroundColor = colors[colorIndex]; 
    }

    if (button) {
        button.addEventListener('click', changeColor);
    }
}

// TASK 1:
function setupThemeToggle() {
    const toggleButton = document.getElementById('theme-toggle-btn');
    const body = document.body;

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        if (toggleButton) {
             toggleButton.textContent = 'Day Mode';
        }
    } else {
         if (toggleButton) {
             toggleButton.textContent = 'Night Mode';
        }
    }

    if (toggleButton) {
        toggleButton.addEventListener('click', () => {
            if (body.classList.contains('dark-theme')) {
                body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
                toggleButton.textContent = 'Night Mode';
            } else {
                body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
                toggleButton.textContent = 'Day Mode';
            }
        });
    }
}

// TASK 4:
function displayTimeBasedGreeting() {
    const greetingElement = document.getElementById('time-based-greeting');
    if (!greetingElement) return;

    const hour = new Date().getHours();
    let greeting;

    // TASK 4: Use a switch statement to determine the greeting
    switch (true) {
        case (hour >= 5 && hour < 12):
            greeting = 'Good Morning! Have a Great Flight!';
            break;
        case (hour >= 12 && hour < 18):
            greeting = 'Good Afternoon! Where Are You Flying Today?';
            break;
        case (hour >= 18 && hour < 22):
            greeting = 'Good Evening! Ready for Your Next Journey?';
            break;
        default:
            greeting = 'Welcome! The Night Sky Awaits Your Travel.';
    }

    greetingElement.textContent = greeting;
}

// TASK 3: 
function submitDataAsync(data, callback) {
    console.log('Simulating data submission:', data);
    
    setTimeout(() => {
        const success = true; 
        callback(success); 
    }, 1000); 
}

// TASK 3:
function setupContactFormSubmission() {
    const form = document.getElementById('contact-form');
    const successMessage = document.getElementById('contact-success-message');
    if (!form) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault(); 

        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };

        submitDataAsync(formData, (isSuccess) => {
            if (isSuccess) {
                form.reset(); 
                successMessage.style.display = 'block'; 
                
                
                setTimeout(() => {
                    successMessage.style.display = 'none';
                }, 5000);
            } else {
                alert('Submission failed. Please try again.');
            }
        });
    });
}

// TASK 4: 
function renderCityCarousel() {
    const carouselInner = document.querySelector('.city-carousel');
    if (!carouselInner) return;

    carouselInner.innerHTML = '';
    
    cityData.forEach((city, index) => {
        const slide = document.createElement('div');
        slide.classList.add('city-slide');
        if (index === 0) {
            slide.classList.add('active'); 
        }

        const cityImage = document.createElement('img');
        cityImage.src = city.image;
        cityImage.alt = `${city.name} skyline`;
        
        slide.appendChild(cityImage);
        carouselInner.appendChild(slide);
    });
}

// TASK 2:
function setupCityGallery() {
    const mainCarouselWrapper = document.querySelector('.city-carousel-inner');
    const mainCarousel = document.querySelector('.city-carousel');
    if (!mainCarousel) return;

    const thumbnailsContainer = document.createElement('div');
    thumbnailsContainer.classList.add('city-thumbnails');
    mainCarouselWrapper.appendChild(thumbnailsContainer);
    
    // TASK 4:
    const thumbnailsHTML = cityData.map((city, index) => `
        <img 
            src="${city.image}" 
            alt="${city.name}" 
            data-city-index="${index}" 
            class="thumbnail-img ${index === 0 ? 'active-thumbnail' : ''}"
        >
    `).join('');
    
    thumbnailsContainer.innerHTML = thumbnailsHTML;
    
    const thumbnailImages = document.querySelectorAll('.thumbnail-img');
    const citySlides = document.querySelectorAll('.city-slide');

    thumbnailImages.forEach((thumbnail, index) => {
        thumbnail.addEventListener('click', (event) => {
            
            // TASK 2: 
            citySlides.forEach(slide => slide.classList.remove('active'));
            citySlides[index].classList.add('active');

            thumbnailImages.forEach(img => img.classList.remove('active-thumbnail'));
            event.target.classList.add('active-thumbnail');
        });
    });
}


function updateDateTime() {
    const dateTimeElement = document.getElementById('current-date-time');

    if (dateTimeElement) {
        const now = new Date();
        
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit',
            hour12: false 
        };
        
        const formattedDateTime = now.toLocaleDateString('en-US', options);

        dateTimeElement.textContent = ` | Current Time: ${formattedDateTime}`;
    }
}


// --- START: jQuery-specific functions for Assignment 7 Part 1 ---

// Task 1: Real-time Search and Live Filter (Services Page)
function setupFlightClassFilter() {
    // Используем .on('keyup') для фильтрации в реальном времени
    $('#class-filter-input').on('keyup', function() {
        const filterText = $(this).val().toLowerCase();
        
        $('.flight-classes-grid .class-card-item').each(function() {
            const cardText = $(this).text().toLowerCase();
            
            if (cardText.includes(filterText)) {
                $(this).show(); // Показать, если текст совпадает
            } else {
                $(this).hide(); // Скрыть, если текст не совпадает
            }
        });
    });
}

// Task 2: Autocomplete Search Suggestions (Home Page)
function setupCityAutocomplete() {
    const $input = $('#departure-city');
    const $suggestions = $('#city-suggestions');
    const cityNames = cityData.map(city => city.name);

    // Фильтрация и отображение предложений
    $input.on('keyup', function() {
        const searchText = $(this).val().toLowerCase();
        
        if (searchText.length === 0) {
            $suggestions.empty().hide();
            return;
        }

        const filteredCities = cityNames.filter(name => 
            name.toLowerCase().startsWith(searchText)
        );
        
        $suggestions.empty();
        
        if (filteredCities.length > 0) {
            filteredCities.forEach(cityName => {
                // Создание элемента предложения и обработчик клика
                const $item = $('<div>')
                    .addClass('suggestion-item')
                    .text(cityName)
                    .on('click', function() {
                        $input.val(cityName);
                        $suggestions.empty().hide();
                    });
                $suggestions.append($item);
            });
            $suggestions.show();
        } else {
            $suggestions.hide();
        }
    });

    $(document).on('click', function(e) {
        if (!$(e.target).closest('.input-autocomplete-wrapper').length) {
            $suggestions.hide();
        }
    });
}

// Task 3: Search Highlighting (About Page)
function setupSearchHighlighting() {
    const $contentArea = $('.about-details, .about-intro, .partners-section'); 
    const originalContent = {};

    $contentArea.each(function(index) {
        originalContent[index] = $(this).html();
    });
    
    function clearHighlighting() {
        $contentArea.each(function(index) {
            $(this).html(originalContent[index]);
        });
    }

    $('#clear-highlight-btn').on('click', clearHighlighting);

    $('#highlight-btn').on('click', function() {
        const keyword = $('#highlight-keyword-input').val().trim();
        clearHighlighting(); 

        if (keyword === '') {
            return;
        }
        
        const escapedKeyword = keyword.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
        const regex = new RegExp(`(${escapedKeyword})`, 'gi');
        
        const replacement = '<span class="highlight">$1</span>';

        $contentArea.each(function() {
            let textContent = $(this).html();
            textContent = textContent.replace(regex, replacement);
            $(this).html(textContent);
        });
    });
}

function animateCounter($element) {
    const target = parseInt($element.data('target'));
    const suffix = $element.data('suffix');
    const duration = 1500; 
    const $this = $element;

    $this.stop(true, true); 

    $({ countNum: 0 }).animate({ countNum: target }, {
        duration: duration,
        easing: 'swing',
        step: function() {
            $this.text(Math.floor(this.countNum) + suffix);
        },
        complete: function() {
            $this.text(target + suffix);
        }
    });
}



// Task 5 Refactored: Modified setupAccordion using jQuery 
function setupAccordion() {
    const $accordionHeaders = $('.accordion-header'); // Используем jQuery selector
    
    $accordionHeaders.on('click', function() {
        const $header = $(this);
        const $content = $header.next('.accordion-content');
        const isContentVisible = $header.hasClass('active');

        // 1. Сброс/закрытие всех остальных аккордеонов
        $('.accordion-header').not($header).removeClass('active');
        $('.accordion-content').not($content).css('maxHeight', '0px')
            .find('.count-up').each(function() {
                resetCounter($(this));
            });

        // 2. Логика открытия/закрытия текущего аккордеона
        if (isContentVisible) {
            // ЗАКРЫТИЕ: Сброс текущего счетчика и закрытие контента
            $content.css('maxHeight', '0px');
            $header.removeClass('active');
            $content.find('.count-up').each(function() {
                resetCounter($(this));
            });
            
        } else {
            // ОТКРЫТИЕ: Запуск анимации счетчика и открытие контента
            $content.css('maxHeight', $content.prop('scrollHeight') + 'px');
            $header.addClass('active');
            $content.find('.count-up').each(function() {
                resetCounter($(this)); 
                animateCounter($(this));
            });
        }
    });
}


$(document).ready(function() {
    console.log("jQuery is ready!"); // Task 0: Test

    const registerForm = document.querySelector('.register-box form');
    if (registerForm) {
        registerForm.addEventListener('submit', validateRegistrationForm);
    }
    setupAccordion();
    setupPopup();
    setupBackgroundColorChanger(); 

    // TASK 1: 
    setupThemeToggle();

    // TASK 4: 
    displayTimeBasedGreeting();

    // TASK 3:
    setupContactFormSubmission();
    
    // TASK 2 & 4: 
    if (document.querySelector('.city-carousel')) { 
        renderCityCarousel();
        setupCityGallery();
    }

    updateDateTime();
    setInterval(updateDateTime, 1000); 
    
    setupFlightClassFilter(); 
    setupCityAutocomplete(); 
    setupSearchHighlighting(); 
});