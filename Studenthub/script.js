function closeNotification() {
    document.getElementById("notification").style.display = "none";
}
document.querySelectorAll(".faq-question").forEach(function(button) {
    button.addEventListener("click", function() {
        var answer = this.nextElementSibling;

        if (answer.style.display === "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }
    });
});
function openModal() {
    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}
var currentSlide = 0;
var slides = document.querySelectorAll(".slide");

function showSlide(number) {
    slides.forEach(function(slide) {
        slide.classList.remove("active");
    });

    slides[number].classList.add("active");
}

function nextSlide() {
    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}

function previousSlide() {
    currentSlide--;

    if (currentSlide < 0) {
        currentSlide = slides.length - 1;
    }

    showSlide(currentSlide);
}
function toggleMenu() {
    document.getElementById("main-nav").classList.toggle("show");
}
function toggleTheme() {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
}