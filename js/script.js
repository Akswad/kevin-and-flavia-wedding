
document.addEventListener("DOMContentLoaded", function () {

  const opening = document.getElementById("opening");
  const envelope = document.getElementById("envelope");
  const waxSeal = document.getElementById("waxSeal");
  const openButton = document.getElementById("openButton");
  const mainContent = document.getElementById("mainContent");

  const music = document.getElementById("weddingMusic");
  const musicButton = document.getElementById("musicButton");

  let opened = false;
  let musicPlaying = false;

  // LOCK PAGE UNTIL INVITATION OPENS
  document.body.classList.add("locked");

  // OPEN INVITATION
  function openInvitation() {

    if (opened) return;
    opened = true;

    // Start envelope animation
    envelope.classList.add("open");

    waxSeal.disabled = true;
    openButton.disabled = true;
    openButton.innerHTML = "OPENING YOUR INVITATION...";

    // Try playing music without delaying the opening
    music.play().then(function () {
      musicPlaying = true;
      musicButton.innerHTML = "♫ <span>Music On</span>";
    }).catch(function () {
      musicPlaying = false;
      musicButton.innerHTML = "♫ <span>Music Off</span>";
    });

    // Show the main website after the envelope opens
    setTimeout(function () {
      opening.classList.add("hidden");
      mainContent.classList.add("visible");
      document.body.classList.remove("locked");

      startPetals();
    }, 1800);
  }

  // BOTH THE SEAL AND BUTTON OPEN THE INVITATION
  waxSeal.addEventListener("click", openInvitation);
  openButton.addEventListener("click", openInvitation);

  // MUSIC BUTTON
  musicButton.addEventListener("click", function () {

    if (musicPlaying) {
      music.pause();
      musicPlaying = false;
      musicButton.innerHTML = "♫ <span>Music Off</span>";
    } else {
      music.play().then(function () {
        musicPlaying = true;
        musicButton.innerHTML = "♫ <span>Music On</span>";
      }).catch(function () {
        musicButton.innerHTML = "♫ <span>Music Off</span>";
      });
    }
  });

  // COUNTDOWN
  const weddingDate = new Date(
    "2026-12-28T16:00:00+05:30"
  ).getTime();

  function updateCountdown() {

    const now = Date.now();
    const remaining = Math.max(0, weddingDate - now);

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const minutes = Math.floor((remaining % 3600000) / 60000);
    const seconds = Math.floor((remaining % 60000) / 1000);

    document.getElementById("days").textContent =
      String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
      String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
      String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
      String(seconds).padStart(2, "0");
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  // SCROLL REVEAL
  const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      }

    });

  }, {
    threshold: 0.12
  });

  document.querySelectorAll(".reveal").forEach(function (element) {
    observer.observe(element);
  });

  // FALLING PETALS
  let petalTimer = null;

  function createPetal() {

    const petal = document.createElement("span");

    petal.className = "petal";
    petal.textContent = Math.random() > 0.5 ? "✿" : "❀";

    petal.style.left = Math.random() * 100 + "vw";
    petal.style.fontSize = (12 + Math.random() * 12) + "px";
    petal.style.opacity = 0.35 + Math.random() * 0.4;
    petal.style.animationDuration = (7 + Math.random() * 5) + "s";

    document.body.appendChild(petal);

    setTimeout(function () {
      petal.remove();
    }, 13000);
  }

  function startPetals() {

    if (window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches) {
      return;
    }

    if (petalTimer) return;

    petalTimer = setInterval(createPetal, 1100);
  }

});
