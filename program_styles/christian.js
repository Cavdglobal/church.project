const images = [
    'url("./program_images/img18.png")',   
    'url("./program_images/img2.jpg")',   
];

let currentImageIndex = 0;
const carousels = [
    document.getElementById('carousel'),
    document.getElementById('carousel2'),
];

carousels.forEach((carousel, index) => {
    carousel.style.zIndex = -1;
});

function changeBackgroundImage() {
    carousels[currentImageIndex].style.zIndex = -1;
    carousels[currentImageIndex].classList.remove('visible')

    currentImageIndex = (currentImageIndex + 1) % images.length;
    const nextCarousel = carousels[currentImageIndex];

    nextCarousel.style.backgroundImage = images[currentImageIndex];
    nextCarousel.style.zIndex = 1; 
    nextCarousel.classList.add('visible'); 
}

setInterval(changeBackgroundImage, 3000);
changeBackgroundImage();

    function animateCounter(id, start, end, duration) {
        let current = start;
        const increment = (end - start) / (duration / 50); 
        
        const counter = document.getElementById(id);
        
        const interval = setInterval(() => {
          current += increment;
          
          counter.innerText = Math.floor(current);
          
          if (current >= end) {
            clearInterval(interval);
            counter.innerText = end;
          }
        }, 50);
      }
    
      animateCounter("members-counter", 0, 5000, 2000);
      animateCounter("pastors-counter", 0, 120, 1500);  
      animateCounter("donation-counter", 0, 5300760, 2500);
      animateCounter("churches-counter", 0, 80, 1800); 
      