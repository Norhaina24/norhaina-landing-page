
// TECHNOLOGY BACKGROUND CAROUSEL

const slides = document.querySelectorAll(".bg-slide");
const dots = document.querySelectorAll(".dot");

const backgrounds = [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1920&q=85",

    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1920&q=85",

    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=85"
];

let currentSlide = 0;
let timer;

// SET BACKGROUND IMAGES

slides.forEach((slide, index) => {
    slide.style.backgroundImage =
        `url("${backgrounds[index]}")`;
});

// CHANGE SLIDE

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    currentSlide = index;

    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");
}

// NEXT SLIDE

function nextSlide() {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

// PREVIOUS SLIDE

function previousSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}

// BUTTON EVENTS

document.getElementById("nextBtn").addEventListener("click", () => {
    nextSlide();
    restartTimer();
});

document.getElementById("prevBtn").addEventListener("click", () => {
    previousSlide();
    restartTimer();
});

// DOT EVENTS

dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showSlide(index);
        restartTimer();
    });
});

// AUTOMATIC CAROUSEL

function restartTimer() {
    clearInterval(timer);
    timer = setInterval(nextSlide, 4000);
}

showSlide(0);
restartTimer();

// PROFILE PICTURE UPLOAD

const profileUpload = document.getElementById("profileUpload");
const profilePreview = document.getElementById("profilePreview");

profileUpload.addEventListener("change", function() {

    const file = this.files[0];

    if (file && file.type.startsWith("image/")) {
        profilePreview.src = URL.createObjectURL(file);
    }

});
