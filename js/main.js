console.log("JavaScript is connected!");
let exploreButton = document.getElementById("exploreBtn");

exploreButton.addEventListener("click", function () {
    document.getElementById("careers").scrollIntoView({
        behavior: "smooth"
    });
});


let menuButton = document.getElementById("menuBtn");
let navMenu = document.getElementById("navMenu");

menuButton.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});

