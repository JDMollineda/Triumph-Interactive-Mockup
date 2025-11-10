
const countdown = () => {
  const now = new Date();
  const targetDate = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() + 1,
    10,
    0,
    0
  );

  if (now >= targetDate) {
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
  } else {
    const diff = targetDate - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    document.getElementById("hours").textContent = String(hours).padStart(
      2,
      "0"
    );
    document.getElementById("minutes").textContent = String(minutes).padStart(
      2,
      "0"
    );
    document.getElementById("seconds").textContent = String(seconds).padStart(
      2,
      "0"
    );

    setTimeout(countdown, 1000);
  }
};

const toggleNav = () => {
  const hamburger = document.querySelector(".header__nav-toggle");
  const nav = document.querySelector(".header__nav");
  const navLinks = document.querySelectorAll(".header__nav-link--hidden, .header__nav-btn--give");

  if (!hamburger || !nav) return;

  const updateARIA = (isExpanded) => {
    hamburger.setAttribute("aria-expanded", isExpanded);
    nav.setAttribute("aria-hidden", !isExpanded);
  };

  const isMobile = () => window.innerWidth <= 768;

  // Handle window resize
  window.addEventListener('resize', () => {
    if (!isMobile()) {
      nav.classList.remove('active');
      hamburger.classList.remove('rotate-90');
      navLinks.forEach(item => item.classList.remove('hidden'));
      updateARIA(false);
    }
  });

  hamburger.addEventListener("click", () => {
    const isExpanded = nav.classList.toggle("bg-hide");
    
    navLinks.forEach(item => {
      item.classList.toggle("hidden");
    });

    hamburger.classList.toggle("rotate-90");
    updateARIA(!nav.classList.contains("bg-hide"));
  });

  // Close menu on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !nav.classList.contains("bg-hide")) {
      nav.classList.add("bg-hide");
      navLinks.forEach(item => item.classList.add("hidden"));
      hamburger.classList.remove("rotate-90");
      updateARIA(false);
    }
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !hamburger.contains(e.target) && !nav.classList.contains("bg-hide")) {
      nav.classList.add("bg-hide");
      navLinks.forEach(item => item.classList.add("hidden"));
      hamburger.classList.remove("rotate-90");
      updateARIA(false);
    }
  });
};

const createAccount = () => {
  document.querySelector(".create-account").addEventListener("click", () => {
    const modal = document.querySelector("#myModal");

    modal.children[0].remove();
    modal.classList.add("sign-up-modal");
    let signUp = document.createElement("form");
    signUp.setAttribute("class", "form-create-account");
    signUp.innerHTML = `
      <div class="col-create-account">
        <label for="create-name">Name</label>
        <input type="text" name="Name" id="create-name" placeholder="John">
        <label for="create-last-name">LastName</label>
        <input type="text" name="LastName" id="create-last-name" placeholder="Doe">
        <label for="create-email">Email</label>
        <input type="email" name="Email" id="create-email" placeholder="john@email.com">
        <label for="create-phone">Phone Number</label>
        <input type="tel" name="Phone" id="create-phone" placeholder="(000) 000-0000">
      </div>
      <div class="col-create-account">        
        <label for="create-username">Username</label>
        <input type="text" name="Username" id="create-username">
        <label for="create-password">Password</label>
        <input type="password" name="Password" id="create-password">
        <button type="submit" class="btn btn-outline-light">Create Account</button>
        <button type="cancel" class="btn btn-outline-light">Cancel</button>
      </div>
    `
    modal.append(signUp);
    console.dir(modal);
  });
};

// Initialize Programs Carousel
const initProgramsCarousel = () => {
  const isMobile = window.innerWidth <= 768;
  const programsContainer = document.querySelector('.programs__slider');
  
  if (isMobile) {
    // Convert to menu view on mobile
    if (programsContainer) {
      programsContainer.classList.add('programs__menu');
      programsContainer.classList.remove('swiper');
    }
    return;
  }

  const programsSwiper = new Swiper('.programs__slider', {
    // Optional parameters
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    centeredSlides: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
      pauseOnMouseEnter: true
    },
    
    // Responsive breakpoints
    breakpoints: {
      // when window width is >= 640px
      640: {
        slidesPerView: 2,
      },
      // when window width is >= 992px
      992: {
        slidesPerView: 3,
      },
      // when window width is >= 1200px
      1200: {
        slidesPerView: 4,
      },
    },

    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },

    // Pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },

    // Accessibility
    a11y: {
      prevSlideMessage: 'Previous ministry program',
      nextSlideMessage: 'Next ministry program',
      firstSlideMessage: 'This is the first ministry program',
      lastSlideMessage: 'This is the last ministry program',
      paginationBulletMessage: 'Go to ministry program {{index}}'
    },
    
    // Enable keyboard control
    keyboard: {
      enabled: true,
      onlyInViewport: true,
    },

    // Enable mousewheel control
    mousewheel: {
      invert: false,
    },
  });
};

// Initialize all components
const initApp = () => {
  toggleNav();
  countdown();
  initProgramsCarousel();
};

// Start the application
initApp();
