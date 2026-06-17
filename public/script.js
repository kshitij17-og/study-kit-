document.addEventListener('DOMContentLoaded', () => {

  // --- CTA Button Logic ---
  const startButton = document.getElementById('start-learning-btn');
  if (startButton) {
    startButton.addEventListener('click', () => {
      console.log("CTA button clicked! Redirecting to Books page...");
      window.location.href = 'book.html'; // now goes to Books & Stationery
    });
  }

  // --- Navbar Scroll Effect ---
  const navbar = document.querySelector('.navbar');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);

});
