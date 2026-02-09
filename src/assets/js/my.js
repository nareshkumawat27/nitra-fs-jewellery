// menu toggle
const menuToggle = document.getElementById("menuToggle");
const menuClose = document.getElementById("menuClose");
const mobileMenu = document.getElementById("mobileMenu");

menuToggle.addEventListener("click", () => {
    mobileMenu.classList.remove("translate-x-full");
});

menuClose.addEventListener("click", () => {
    mobileMenu.classList.add("translate-x-full");
});
// dropdown menu 
document.addEventListener("click", function (e) {
    const clickedBtn = e.target.closest(".pageBtn");
    const allMenus = document.querySelectorAll(".dropdownMenu");
    if (clickedBtn) {
        e.preventDefault();

        const dropdown = clickedBtn.closest(".dropdown");
        const menu = dropdown.querySelector(".dropdownMenu");
        allMenus.forEach(m => {
            if (m !== menu) m.classList.add("hidden");
        });
        menu.classList.toggle("hidden");
        return;
    }
    allMenus.forEach(menu => menu.classList.add("hidden"));
});

// our promise carousel
$('.ourPromise-carousel').owlCarousel({
    loop: true,
    margin: 26,
    nav: true,
    dots: false,
    navText: [
        '<i class="fa-solid fa-arrow-left"></i>',
        '<i class="fa-solid fa-arrow-right"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        568: {
            items: 2
        },
        768: {
            items: 3
        },
        1200: {
            items: 4
        }
    }
});


// custom-select
const selects = document.querySelectorAll(".custom-select");

selects.forEach(select => {
    const btn = select.querySelector(".select-btn");
    const menu = select.querySelector(".select-menu");
    const arrow = select.querySelector(".select-arrow");

    btn.addEventListener("click", (e) => {
        e.stopPropagation();

        selects.forEach(other => {
            if (other !== select) {
                other.querySelector(".select-menu").classList.add("hidden");
                other.querySelector(".select-arrow").classList.remove("rotate-180");
            }
        });

        menu.classList.toggle("hidden");
        arrow.classList.toggle("rotate-180");
    });

    menu.addEventListener("click", (e) => {
        e.stopPropagation();
    });
});

document.addEventListener("click", () => {
    selects.forEach(select => {
        select.querySelector(".select-menu").classList.add("hidden");
        select.querySelector(".select-arrow").classList.remove("rotate-180");
    });
});

// product swiper
var swiper = new Swiper(".mySwiper", {
    loop: true,
    spaceBetween: 10,
    slidesPerView: 6.5,
    freeMode: true,
    watchSlidesProgress: true,
    breakpoints: {
        0: {
            slidesPerView: 3,
        },
        568: {
            slidesPerView: 4,
        },
        768: {
            slidesPerView: 6.5,
        },
    },
});
var swiper2 = new Swiper(".mySwiper2", {
    loop: true,
    spaceBetween: 10,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    thumbs: {
        swiper: swiper,
    },
});