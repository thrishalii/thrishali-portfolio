// =====================================================
// MOBILE MENU
// =====================================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// =====================================================
// CLOSE MENU WHEN LINK IS CLICKED
// =====================================================

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// =====================================================
// NAVBAR SCROLL EFFECT
// =====================================================

const navbar = document.querySelector(".navbar-container");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.background =
            "rgba(7, 10, 22, 0.96)";

    } else {

        navbar.style.background =
            "rgba(7, 10, 22, 0.82)";

    }

});


// =====================================================
// SIMPLE SCROLL REVEAL
// =====================================================

const revealElements = document.querySelectorAll(
    ".project-card, .skill-card, .mini-card, .interest-card, .achievement-card, .education-item"
);

const observer = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.12
    }
);


revealElements.forEach(function (element) {

    observer.observe(element);

});