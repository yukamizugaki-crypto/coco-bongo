document.addEventListener('DOMContentLoaded', () => {
  // Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-menu a');

  if (hamburger && mobileMenu) {
    hamburger.addEventListener('click', () => {
      mobileMenu.classList.toggle('active');
      hamburger.classList.toggle('active');
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        hamburger.classList.remove('active');
      });
    });
  }

  // Header Scroll Effect
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Background Canvas Animation (Light particles / Energy wave)
  const canvas = document.getElementById('bg-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width, height;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    }

    window.addEventListener('resize', resize);
    resize();

    const particles = [];
    const colors = ['rgba(255, 107, 158, 0.6)', 'rgba(77, 184, 255, 0.6)', 'rgba(255, 255, 255, 0.4)']; // Pink, Blue, White
    const particleCount = window.innerWidth < 768 ? 50 : 100;

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 0.5;
        this.speedY = Math.random() * -0.5 - 0.1; // moving up
        this.speedX = Math.random() * 0.4 - 0.2; // drifting sideways slightly
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.alpha = Math.random() * 0.5 + 0.1;
      }
      
      update() {
        this.y += this.speedY;
        this.x += this.speedX;

        // Reset if it goes out of screen
        if (this.y < 0) {
          this.y = height;
          this.x = Math.random() * width;
        }
        if (this.x < 0 || this.x > width) {
          this.speedX = -this.speedX;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Add a subtle glow
        ctx.shadowBlur = 10;
        ctx.shadowColor = this.color;
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Add some larger floating blurry orbs for depth
    const orbs = [
      { x: width * 0.2, y: height * 0.8, radius: 150, color: 'rgba(255, 107, 158, 0.1)', vx: 0.2, vy: -0.1 },
      { x: width * 0.8, y: height * 0.3, radius: 200, color: 'rgba(77, 184, 255, 0.1)', vx: -0.15, vy: 0.2 }
    ];

    function animate() {
      ctx.clearRect(0, 0, width, height);
      
      // Draw orbs
      orbs.forEach(orb => {
        orb.x += orb.vx;
        orb.y += orb.vy;
        
        if(orb.x < -orb.radius || orb.x > width + orb.radius) orb.vx *= -1;
        if(orb.y < -orb.radius || orb.y > height + orb.radius) orb.vy *= -1;

        const gradient = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.radius);
        gradient.addColorStop(0, orb.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.beginPath();
        ctx.arc(orb.x, orb.y, orb.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      });

      // Draw particles
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      requestAnimationFrame(animate);
    }

    animate();
  }

  // Concept Slideshow
  const conceptSlides = document.querySelectorAll('.concept-slideshow .slide');
  if (conceptSlides.length > 0) {
    let currentSlide = 0;
    setInterval(() => {
      conceptSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % conceptSlides.length;
      conceptSlides[currentSlide].classList.add('active');
    }, 4000);
  }
});
