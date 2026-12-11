const lightbox = document.getElementById("lightbox");
const enlargedImage = document.getElementById("enlargedImage");
const imageTitle = document.getElementById("imageTitle");

document.querySelectorAll(".gallery img").forEach(img => {
    img.addEventListener("click", () => {
        enlargedImage.src = img.src;
        enlargedImage.alt = img.alt;

        imageTitle.textContent = img.closest("figure")
            .querySelector("figcaption").textContent;

        lightbox.showModal();
    });
});