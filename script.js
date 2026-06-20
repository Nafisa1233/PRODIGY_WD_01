window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.backgroundColor = "blue";
    } else {
        navbar.style.backgroundColor = "black";
    }
});