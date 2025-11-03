window.addEventListener("load", () => {
    const images = document.querySelectorAll(".animatedImage");
    const description = document.getElementById("description");
    const descText = document.getElementById("descText");
    const nextBtn = document.getElementById("nextBtn");
    const prevBtn = document.getElementById("prevBtn");
  
    let currentIndex = 0;
  
    // Initial slide-in animation
    setTimeout(() => {
      images[currentIndex].classList.add("active");
      description.classList.remove("hidden");
      description.classList.add("visibleText");
    }, 500);
  
    function showImage(index) {
      images[currentIndex].classList.remove("active");
      images[currentIndex].classList.add("leave");
  
      setTimeout(() => {
        images[currentIndex].classList.remove("leave");
      }, 800);
  
      currentIndex = (index + images.length) % images.length;
      images[currentIndex].classList.add("active");
  
      descText.textContent = images[currentIndex].dataset.description;
    }
  
    // Next and Previous buttons
    nextBtn.addEventListener("click", () => showImage(currentIndex + 1));
    prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
  
    // Rotation effect on click
    images.forEach((img) => {
      img.addEventListener("click", () => {
        img.classList.add("rotate");
        setTimeout(() => img.classList.remove("rotate"), 1000);
      });
    });
  });
  
  