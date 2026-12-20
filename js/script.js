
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
  let petalTimer = null;

  // LOCK PAGE UNTIL INVITATION OPENS
  document.body.classList.add("locked");

  // MUSIC BUTTON STATUS
  function setMusicButton(isPlaying) {

    musicPlaying = isPlaying;

    if (!musicButton) return;

    musicButton.innerHTML = isPlaying
      ? "♫ <span>Music On</span>"
      : "♫ <span>Music Off</span>";

    musicButton.setAttribute("aria-pressed", String(isPlaying));
  }

  // OPEN INVITATION
  function openInvitation() {

    if (opened) return;

    opened = true;

    if (envelope) {
      envelope.classList.add("open");
    }

    if (waxSeal) {
      waxSeal.disabled = true;
    }

    if (openButton) {
      openButton.disabled = true;
      openButton.innerHTML = "<span>OPENING YOUR INVITATION...</span>";
    }

    // Start music after visitor interaction
    if (music) {

      music.play()
        .then(function () {
          setMusicButton(true);
        })
        .catch(function () {
          setMusicButton(false);
        });

    }

    // Show main website
    window.setTimeout(function () {

      if (opening) {
        opening.classList.add("hidden");
      }

      if (mainContent) {
        mainContent.classList.add("visible");
      }

      document.body.classList.remove("locked");

      startPetals();

    }, 1800);
  }

  // OPEN WITH WAX SEAL OR BUTTON
  if (waxSeal) {
    waxSeal.addEventListener("click", openInvitation);
  }

  if (openButton) {
    openButton.addEventListener("click", openInvitation);
  }

  // MUSIC CONTROL
  if (musicButton && music) {

    musicButton.addEventListener("click", function () {

      if (musicPlaying) {

        music.pause();
        setMusicButton(false);
        return;

      }

      music.play()
        .then(function () {
          setMusicButton(true);
        })
        .catch(function () {
          setMusicButton(false);
        });

    });

    music.addEventListener("pause", function () {
      setMusicButton(false);
    });

    music.addEventListener("play", function () {
      setMusicButton(true);
    });

  }

  // COUNTDOWN
  // Wedding: 28 December 2026, 4:00 PM IST

  const weddingDate = new Date(
    "2026-12-28T16:00:00+05:30"
  ).getTime();

  const countdownIds = [
    "days",
    "hours",
    "minutes",
    "seconds"
  ];

  function updateCountdown() {

    const remaining = Math.max(
      0,
      weddingDate - Date.now()
    );

    const values = [

      Math.floor(remaining / 86400000),

      Math.floor(
        (remaining % 86400000) / 3600000
      ),

      Math.floor(
        (remaining % 3600000) / 60000
      ),

      Math.floor(
        (remaining % 60000) / 1000
      )

    ];

    countdownIds.forEach(function (id, index) {

      const element = document.getElementById(id);

      if (element) {

        element.textContent = String(
          values[index]
        ).padStart(index === 0 ? 2 : 2, "0");

      }

    });
  }

  updateCountdown();

  window.setInterval(updateCountdown, 1000);

  // SCROLL REVEAL
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      function (entries, currentObserver) {

        entries.forEach(function (entry) {

          if (entry.isIntersecting) {

            entry.target.classList.add("active");

            currentObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(function (element) {
      observer.observe(element);
    });

  } else {

    revealElements.forEach(function (element) {
      element.classList.add("active");
    });

  }

  // FALLING PETALS
  function createPetal() {

    const petal = document.createElement("span");

    petal.className = "petal";
    petal.setAttribute("aria-hidden", "true");

    petal.textContent =
      Math.random() > 0.5 ? "✿" : "❀";

    petal.style.left =
      Math.random() * 100 + "vw";

    petal.style.fontSize =
      (12 + Math.random() * 12) + "px";

    petal.style.opacity =
      0.3 + Math.random() * 0.35;

    const duration = 7 + Math.random() * 5;

    petal.style.animationDuration =
      duration + "s";

    document.body.appendChild(petal);

    window.setTimeout(function () {
      petal.remove();
    }, (duration + 1) * 1000);

  }

  function startPetals() {

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    if (petalTimer) return;

    petalTimer = window.setInterval(
      createPetal,
      1300
    );
  }

});
