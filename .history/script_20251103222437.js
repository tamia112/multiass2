window.addEventListener("load", () => {
    const images = document.querySelectorAll(".animatedImage");
    const description = document.getElementById("description");
    const descText = document.getElementById("descText");
    let currentIndex = 0;
  
    // Initial slide-in animation
    setTimeout(() => {
      images[currentIndex].classList.add("active");
      description.classList.remove("hidden");
      description.classList.add("visibleText");
    }, 500);
  
    // Rotate and slide to next image on click
    images.forEach((img, index) => {
      img.addEventListener("click", () => {
        img.classList.add("rotate");
        setTimeout(() => img.classList.remove("rotate"), 1200); // reset rotation
  
        images[currentIndex].classList.remove("active");
        images[currentIndex].classList.add("leave");
  
        setTimeout(() => {
          images[currentIndex].classList.remove("leave");
        }, 800);
  
        currentIndex = (index + 1) % images.length;
        images[currentIndex].classList.add("active");
  
        // Update description text
        descText.textContent = images[currentIndex].dataset.description;
      });
    });
  });
  