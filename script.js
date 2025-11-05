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


// --- START: Task 6 Logic (Loading Spinner) ---
function validateRegistrationForm(event) {
    const $form = $('.register-box form');
    if (!$form.length) return true;

    // Сброс ошибок
    $form.find('.error-message').remove();
    $form.find('.input-error').removeClass('input-error');

    const fullName = $('#fullname').val().trim();
    const email = $('#email').val().trim();
    const password = $('#password').val();
    const confirmPassword = $('#confirm-password').val();
    let isValid = true;

    function displayError($inputElement, message) {
        $inputElement.after(`<div class="error-message">${message}</div>`);
        $inputElement.addClass('input-error');
        isValid = false;
    }

    if (fullName === '') displayError($('#fullname'), 'Full name is required.');
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') displayError($('#email'), 'Email is required.');
    else if (!emailPattern.test(email)) displayError($('#email'), 'Invalid email format.');
    if (password === '') displayError($('#password'), 'Password is required.');
    else if (password.length < 6) displayError($('#password'), 'Password must be at least 6 characters.');
    if (confirmPassword === '') displayError($('#confirm-password'), 'Confirm password is required.');
    else if (password !== confirmPassword) displayError($('#confirm-password'), 'Passwords do not match.');
    
    if (!isValid) {
        event.preventDefault(); 
        $('#register-btn').addClass('shake-animation'); 
        setTimeout(() => { $('#register-btn').removeClass('shake-animation'); }, 500); 
        return;
    }

    // Task 6: Логика спиннера
    event.preventDefault(); 
    const $button = $('#register-btn');
    
    $button.find('.button-text').text('Please wait...');
    $button.find('.spinner-border').show();
    $button.prop('disabled', true); 
    
    setTimeout(() => {
        alert('Registration successful!'); 
        $button.find('.button-text').text('Register');
        $button.find('.spinner-border').hide();
        $button.prop('disabled', false);
        $form.get(0).reset(); 
    }, 2000); 
}
// --- END: Task 6 Logic ---


// --- START: Task 5 Logic (Animated Number Counter) ---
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

function resetCounter($element) {
    $element.stop(true, true);
    const initialText = '0' + $element.data('suffix');
    $element.text(initialText);
}


function setupAccordion() {
    const $accordionHeaders = $('.accordion-header'); 
    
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
            $content.css('maxHeight', '0px');
            $header.removeClass('active');
            $content.find('.count-up').each(function() {
                resetCounter($(this));
            });
            
        } else {
            $content.css('maxHeight', $content.prop('scrollHeight') + 'px');
            $header.addClass('active');
            $content.find('.count-up').each(function() {
                resetCounter($(this)); 
                animateCounter($(this));
            });
        }
    });
}
// --- END: Task 5 Logic ---


// --- Task 6: Popup Logic (оставляем, как есть) ---
function setupPopup() {
    const openButton = document.querySelector('.hero-buttons .btn-filled'); 
    const closeButton = document.getElementById('popup-close');
    const popupOverlay = document.getElementById('popup-overlay');
    const popupContent = document.querySelector('.popup-content');

    if (openButton) {
        openButton.addEventListener('click', (e) => {
            e.preventDefault();
            
            playNotificationSound(); 
            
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


// --- Task 1: Theme Toggle (оставляем, как есть) ---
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

// --- Task 4: Greeting (оставляем, как есть) ---
function displayTimeBasedGreeting() {
    const greetingElement = document.getElementById('time-based-greeting');
    if (!greetingElement) return;

    const hour = new Date().getHours();
    let greeting;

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

// --- Contact Form (оставляем, как есть) ---
function submitDataAsync(data, callback) {
    console.log('Simulating data submission:', data);
    
    setTimeout(() => {
        const success = true; 
        callback(success); 
    }, 1000); 
}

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

// --- Cities (оставляем, как есть) ---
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

function setupCityGallery() {
    const mainCarouselWrapper = document.querySelector('.city-carousel-inner');
    const mainCarousel = document.querySelector('.city-carousel');
    if (!mainCarousel) return;

    const thumbnailsContainer = document.createElement('div');
    thumbnailsContainer.classList.add('city-thumbnails');
    mainCarouselWrapper.appendChild(thumbnailsContainer);
    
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


// --- TASK 1: Live Filter (оставляем, как есть) ---
function setupFlightClassFilter() {
    $('#class-filter-input').on('keyup', function() {
        const filterText = $(this).val().toLowerCase();
        
        $('.flight-classes-grid .class-card-item').each(function() {
            const cardText = $(this).text().toLowerCase();
            
            if (cardText.includes(filterText)) {
                $(this).show(); 
            } else {
                $(this).hide(); 
            }
        });
    });
}

// --- TASK 2: Autocomplete (оставляем, как есть) ---
function setupCityAutocomplete() {
    const $input = $('#departure-city');
    const $suggestions = $('#city-suggestions');
    const cityNames = cityData.map(city => city.name);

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

// --- TASK 3: Search Highlighting (оставляем, как есть) ---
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


// --- TASK 4: Scroll Progress Bar FIX ---
function setupScrollProgressBar() {
    $(window).on('scroll', function() {
        const docHeight = $(document).height();
        const winHeight = $(window).height();
        const scrollTop = $(window).scrollTop();
        const scrollable = docHeight - winHeight;
        
        if (scrollable > 0) {
            const progress = (scrollTop / scrollable) * 100;
            $('#scroll-progress-bar').css('width', progress + '%');
        } else {
             $('#scroll-progress-bar').css('width', '100%');
        }
    });
}


// Main initialization block
$(document).ready(function() {
    console.log("jQuery is ready!"); // Task 0: Test

    // ПРАВИЛЬНЫЙ ВЫЗОВ для Task 6
    $('.register-box form').on('submit', validateRegistrationForm); 
    
    setupAccordion(); // Теперь содержит Task 5
    setupPopup();
    // setupBackgroundColorChanger(); // Удалена
    setupThemeToggle();
    displayTimeBasedGreeting();
    setupContactFormSubmission();
    
    if (document.querySelector('.city-carousel')) { 
        renderCityCarousel();
        setupCityGallery();
    }

    updateDateTime();
    setInterval(updateDateTime, 1000); 
    
    // --- Добавляем вызовы функций для Part 1 ---
    setupFlightClassFilter(); 
    setupCityAutocomplete(); 
    setupSearchHighlighting(); 

    // --- Добавляем вызовы функций для Part 2 ---
    setupScrollProgressBar(); 
});

// --- START: Logic for Service Class Modal ---
function setupServiceClassModal() {
    // 1. Информация о классах
    const classInfo = {
        'economy': {
            title: 'Economy Class',
            description: 'Идеальный выбор для путешественников, ценящих доступность. Вы получаете комфортное кресло, базовое обслуживание и возможность насладиться полетом по самой выгодной цене.'
        },
        'comfort': {
            title: 'Comfort Class',
            description: 'Больше, чем просто эконом. Этот класс предлагает увеличенное пространство для ног, приоритетную посадку на борт и улучшенное бортовое питание. Отличное сочетание цены и комфорта.'
        },
        'business': {
            title: 'Business Class',
            description: 'Максимум привилегий. Вас ждут кресла, раскладывающиеся в полноценную кровать, эксклюзивное меню, доступ в бизнес-залы и персональное обслуживание на борту.'
        }
    };

    // 2. Находим элементы модального окна
    const $modalOverlay = $('#class-modal-overlay');
    const $modalContent = $('.class-modal-content');
    const $modalTitle = $('#class-modal-title');
    const $modalDescription = $('#class-modal-description');

    // 3. Открываем модальное окно при нажатии на кнопку
    $('.btn-learn-more').on('click', function(e) {
        e.preventDefault(); // Остановить переход по ссылке #

        const classKey = $(this).data('class'); // Получаем 'economy', 'comfort' или 'business'
        const info = classInfo[classKey];

        if (info) {
            // 4. Заполняем модальное окно
            $modalTitle.text(info.title);
            $modalDescription.text(info.description);

            // 5. Показываем модальное окно
            $modalOverlay.css('display', 'flex');
            setTimeout(() => {
                $modalContent.addClass('show');
            }, 10);
        }
    });

    // 6. Функция закрытия модального окна
    function closeModal() {
        $modalContent.removeClass('show');
        setTimeout(() => {
            $modalOverlay.css('display', 'none');
        }, 300); // 300ms - время анимации
    }

    // 7. Закрываем по кнопке "X" или по клику на фон
    $('#class-modal-close').on('click', closeModal);
    $modalOverlay.on('click', function(e) {
        if (e.target === this) { // Если клик был именно по оверлею, а не по контенту
            closeModal();
        }
    });
}
$(document).ready(function() {
    console.log("jQuery is ready!"); 

    // ... (тут все ваши существующие setup-функции) ...
    
    setupCopyToClipboard();
    setupLazyLoading();

    // --- ДОБАВЬТЕ ЭТУ СТРОКУ ---
    setupServiceClassModal(); 
});