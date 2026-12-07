document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle (Module 7.2, 7.3, 7.4)
    const menuToggleBtn = document.getElementById("menu-toggle-btn");
    const mainNav = document.getElementById("main-nav");

    if (menuToggleBtn && mainNav) {
        menuToggleBtn.addEventListener("click", function () {
            mainNav.classList.toggle("open");
        });
    }

    // 2. Responsive Image Slider on Home Page (Module 6.5, 7.3, 7.5)
    const sliderImage = document.getElementById("slider-image");
    const sliderTitle = document.getElementById("slider-title");
    const sliderCaption = document.getElementById("slider-caption");
    const slideCounter = document.getElementById("slide-counter");
    const prevSlideBtn = document.getElementById("prev-slide-btn");
    const nextSlideBtn = document.getElementById("next-slide-btn");

    const slides = [
        {
            src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Typical_French_bakery_pastries.jpg/1280px-Typical_French_bakery_pastries.jpg",
            alt: "Freshly baked pastries arranged in a warm bakery counter",
            title: "Fresh Morning Pastry Counter",
            caption: "Warm croissants, sweet buns, and daily bakes stocked fresh from 9:00 AM."
        },
        {
            src: "https://upload.wikimedia.org/wikipedia/commons/d/df/Chocolate_cake.jpg",
            alt: "Layered chocolate celebration cake slice",
            title: "Customised Celebration Cakes",
            caption: "Rich chocolate truffle and custom theme cakes made to order in Irla."
        },
        {
            src: "https://upload.wikimedia.org/wikipedia/commons/0/0a/Chocolate_Beetroot_Brownies.jpg",
            alt: "Fudgy crackle-top chocolate brownies",
            title: "Fudgy Brownies & Baked Treats",
            caption: "Small-batch brownies, glazed donuts, and cheesecakes baked every day."
        },
        {
            src: "https://upload.wikimedia.org/wikipedia/commons/d/d8/Blue_Bottle%2C_Kyoto_Style_Ice_Coffee_%285909775445%29.jpg",
            alt: "Chilled glass of iced cold coffee",
            title: "Chilled Cold Coffee & Hot Cocoa",
            caption: "Refreshing iced coffees and warm Belgian hot chocolate for college breaks."
        }
    ];

    let currentSlideIndex = 0;

    function updateSlide(index) {
        if (!sliderImage) {
            return;
        }
        const current = slides[index];
        sliderImage.setAttribute("src", current.src);
        sliderImage.setAttribute("alt", current.alt);
        sliderTitle.textContent = current.title;
        sliderCaption.textContent = current.caption;
        slideCounter.textContent = `${index + 1} / ${slides.length}`;
    }

    if (sliderImage && prevSlideBtn && nextSlideBtn) {
        nextSlideBtn.addEventListener("click", function () {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlide(currentSlideIndex);
        });

        prevSlideBtn.addEventListener("click", function () {
            currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
            updateSlide(currentSlideIndex);
        });

        // Auto-advance the gallery every 4 seconds
        setInterval(function () {
            currentSlideIndex = (currentSlideIndex + 1) % slides.length;
            updateSlide(currentSlideIndex);
        }, 4000);
    }

    // 3. Contact Form Details Checker (Strictly Syllabus JS, no e.preventDefault)
    const checkFormBtn = document.getElementById("check-form-btn");
    const formStatus = document.getElementById("form-status");

    if (checkFormBtn && formStatus) {
        checkFormBtn.addEventListener("click", function () {
            const nameInput = document.getElementById("customer-name");
            const emailInput = document.getElementById("customer-email");
            const phoneInput = document.getElementById("customer-phone");
            const notesInput = document.getElementById("order-notes");

            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const phoneValue = phoneInput.value.trim();
            const notesValue = notesInput.value.trim();

            formStatus.classList.remove("status-ok");
            formStatus.classList.remove("status-error");

            if (nameValue.length < 2) {
                formStatus.textContent = "Please enter your full name (at least 2 letters).";
                formStatus.classList.add("status-error");
            } else if (emailValue.indexOf("@") === -1) {
                formStatus.textContent = "Please enter a valid email address with @.";
                formStatus.classList.add("status-error");
            } else if (phoneValue.length !== 10) {
                formStatus.textContent = "Please enter a 10-digit phone or WhatsApp number.";
                formStatus.classList.add("status-error");
            } else if (notesValue.length < 5) {
                formStatus.textContent = "Please write a short note about your order or inquiry.";
                formStatus.classList.add("status-error");
            } else {
                formStatus.textContent = `Looks good, ${nameValue}! Click "Send Inquiry" to email Radhe Shyam Bakery.`;
                formStatus.classList.add("status-ok");
            }
        });
    }
});
