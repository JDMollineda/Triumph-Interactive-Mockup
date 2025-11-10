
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

  if (!hamburger) return;

  hamburger.addEventListener("click", () => {
    const nav = document.querySelector(".header__nav");
    if (nav) nav.classList.toggle("bg-hide");

    document.querySelectorAll(".header__nav-link--hidden").forEach((item) => {
      item.classList.toggle("hidden");
    });

    document
      .querySelectorAll(".header__nav li")
      .forEach((item) => item.classList.toggle("hidden"));

    hamburger.classList.toggle("rotate-90");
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

// createAccount();
toggleNav();
countdown();
