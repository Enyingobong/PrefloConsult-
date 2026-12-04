
/* =====================================================
   PREFLOCONSULT HOMEPAGE JAVASCRIPT
   ===================================================== */


/* ================= MOBILE NAVIGATION ================= */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    navLinks.classList.toggle("show");

    const icon = menuToggle.querySelector("i");

    if (navLinks.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
    }

});


/* Close mobile menu when a link is clicked */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");

    });

});


/* ================= SEARCH ================= */

const searchBtn = document.getElementById("searchBtn");
const searchContainer = document.getElementById("searchContainer");
const closeSearch = document.getElementById("closeSearch");
const searchInput = document.getElementById("searchInput");

searchBtn.addEventListener("click", () => {

    searchContainer.classList.toggle("show");

    if (searchContainer.classList.contains("show")) {
        searchInput.focus();
    }

});


closeSearch.addEventListener("click", () => {

    searchContainer.classList.remove("show");
    searchInput.value = "";

});


/* ================= PRODUCT FILTER ================= */

const filterButtons = document.querySelectorAll(".filter-btn");
const products = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.dataset.filter;

        products.forEach(product => {

            const category = product.dataset.category;

            if (filter === "all" || category === filter) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

});


/* ================= CATEGORY FILTER ================= */

const categoryCards = document.querySelectorAll(".category-card");

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        const category = card.dataset.category;

        const matchingFilter = document.querySelector(
            `.filter-btn[data-filter="${category}"]`
        );

        if (matchingFilter) {
            matchingFilter.click();
        }

        document.getElementById("shop").scrollIntoView({
            behavior: "smooth"
        });

    });

});


/* ================= SHOPPING CART ================= */

let cartCount = 0;

const cartCountElement = document.getElementById("cartCount");
const cartNotification = document.getElementById("cartNotification");

const addCartButtons = document.querySelectorAll(".add-cart");

addCartButtons.forEach(button => {

    button.addEventListener("click", () => {

        const productName = button.dataset.product;

        cartCount++;

        cartCountElement.textContent = cartCount;

        showCartNotification(productName);

    });

});


function showCartNotification(productName) {

    const notificationText =
        cartNotification.querySelector("span");

    notificationText.textContent =
        `${productName} added to cart!`;

    cartNotification.classList.add("show");

    setTimeout(() => {

        cartNotification.classList.remove("show");

    }, 2500);

}


/* ================= WISHLIST ================= */

const wishlistButtons =
    document.querySelectorAll(".wishlist");

wishlistButtons.forEach(button => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        icon.classList.toggle("fa-regular");
        icon.classList.toggle("fa-solid");

    });

});


/* ================= COUNTDOWN TIMER ================= */

/*
    Change this date to the actual promotion
    ending date for your store.
*/

const offerEndDate =
    new Date("December 31, 2026 23:59:59").getTime();


function updateCountdown() {

    const now = new Date().getTime();

    const distance = offerEndDate - now;

    if (distance <= 0) {

        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        return;
    }


    const days =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours =
        Math.floor(
            (distance % (1000 * 60 * 60 * 24))
            / (1000 * 60 * 60)
        );

    const minutes =
        Math.floor(
            (distance % (1000 * 60 * 60))
            / (1000 * 60)
        );

    const seconds =
        Math.floor(
            (distance % (1000 * 60))
            / 1000
        );


    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

}


updateCountdown();

setInterval(updateCountdown, 1000);


/* ================= QUICK VIEW ================= */

const quickViewButtons =
    document.querySelectorAll(".quick-view");

quickViewButtons.forEach(button => {

    button.addEventListener("click", () => {

        const product =
            button.closest(".product-card");

        const productName =
            product.querySelector("h3").textContent;

        alert(
            `Quick View\n\n${productName}\n\nProduct details will appear here when connected to your e-commerce backend.`
        );

    });

});


/* ================= SEARCH FUNCTION ================= */

searchInput.addEventListener("input", () => {

    const searchTerm =
        searchInput.value.toLowerCase().trim();

    products.forEach(product => {

        const productName =
            product.querySelector("h3")
                .textContent
                .toLowerCase();

        const category =
            product.querySelector(".product-category")
                .textContent
                .toLowerCase();

        if (
            productName.includes(searchTerm) ||
            category.includes(searchTerm)
        ) {

            product.style.display = "block";

        } else {

            product.style.display = "none";

        }

    });

});


/* ================= CURRENT YEAR ================= */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* ================= ACTIVE NAVIGATION ================= */

window.addEventListener("scroll", () => {

    const sections =
        document.querySelectorAll("section[id]");

    const scrollPosition =
        window.scrollY + 150;

    sections.forEach(section => {

        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (
            scrollPosition >= top &&
            scrollPosition < top + height
        ) {

            document
                .querySelectorAll(".nav-links a")
                .forEach(link => {
                    link.classList.remove("active");
                });

            const activeLink =
                document.querySelector(
                    `.nav-links a[href="#${id}"]`
                );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

});