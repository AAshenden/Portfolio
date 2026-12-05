document.querySelectorAll(".project-carousel").forEach(carousel => {
    const images = carousel.querySelectorAll(".carousel-slide");
    const prevButton = carousel.querySelector(".prev");
    const nextButton = carousel.querySelector(".next");

    let currentIndex = 0;

    function showImage(index) {
        images[currentIndex].classList.remove("active");

        currentIndex = (index + images.length) % images.length;

        images[currentIndex].classList.add("active");
    }

    prevButton.addEventListener("click", () => {
        showImage(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        showImage(currentIndex + 1);
    });
});