window.addEventListener("scroll", () => {
    let scrollY = window.scrollY;
    let socials = document.querySelector(".socials");

    // move socials slightly toward center on scroll
    socials.style.left = 20 + scrollY * 0.1 + "px";
});