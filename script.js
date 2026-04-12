const navLinks = document.querySelectorAll(".site-nav .nav-link");
const sections = document.querySelectorAll("section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
);

sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".site-nav a[href^='#']").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const target = document.querySelector(link.getAttribute("href"));
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
    document.querySelector(".site-nav")?.classList.remove("open");
    document.querySelector(".nav-toggle")?.setAttribute("aria-expanded", "false");
  });
});

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", isOpen.toString());
});

let lastScrollY = window.pageYOffset;
const header = document.querySelector("header");
window.addEventListener("scroll", () => {
  const currentScroll = window.pageYOffset;
  if (currentScroll > lastScrollY && currentScroll > 90) {
    header?.classList.add("hidden");
  } else {
    header?.classList.remove("hidden");
  }
  lastScrollY = currentScroll;
});

const sectionLinkObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const id = entry.target.getAttribute("id");
      const link = document.querySelector(`.site-nav a[href="#${id}"]`);
      if (link) {
        link.classList.toggle("active", entry.isIntersecting);
      }
    });
  },
  { threshold: 0.35 }
);

sections.forEach((section) => sectionLinkObserver.observe(section));

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60)
    .toString()
    .padStart(2, "0");
  return `${mins}:${secs}`;
};

const audioTracks = document.querySelectorAll(".audio-track");
let activeAudio = null;

const resetTrack = (track) => {
  const button = track.querySelector(".play-btn");
  const progress = track.querySelector(".progress");
  const timeLabel = track.querySelector(".track-time");
  button.textContent = "Play";
  progress.style.width = "0%";
  timeLabel.textContent = "0:00 / 0:00";
};

audioTracks.forEach((track) => {
  const audio = track.querySelector("audio");
  const button = track.querySelector(".play-btn");
  const progress = track.querySelector(".progress");
  const timeLabel = track.querySelector(".track-time");
  const progressWrap = track.querySelector(".progress-wrap");

  audio.addEventListener("loadedmetadata", () => {
    timeLabel.textContent = `0:00 / ${formatTime(audio.duration)}`;
  });

  audio.addEventListener("timeupdate", () => {
    if (!audio.duration) return;
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.style.width = `${percent}%`;
    timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(
      audio.duration
    )}`;
  });

  audio.addEventListener("ended", () => {
    button.textContent = "Play";
    progress.style.width = "0%";
  });

  button.addEventListener("click", () => {
    if (activeAudio && activeAudio !== audio) {
      activeAudio.pause();
      activeAudio.currentTime = 0;
      resetTrack(activeAudio.closest(".audio-track"));
    }

    if (audio.paused) {
      audio.play();
      button.textContent = "Pause";
      activeAudio = audio;
    } else {
      audio.pause();
      button.textContent = "Play";
    }
  });

  progressWrap.addEventListener("click", (event) => {
    const rect = progressWrap.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const percentage = clickX / rect.width;
    audio.currentTime = percentage * audio.duration;
  });
});

// Ad Popup
document.addEventListener('DOMContentLoaded', () => {
  const adPopup = document.getElementById('ad-popup');
  const closeBtn = document.getElementById('close-ad');

  // Show popup on load
  adPopup.classList.add('active');

  // Close on button click
  closeBtn.addEventListener('click', () => {
    adPopup.classList.remove('active');
  });

  // Close on outside click
  adPopup.addEventListener('click', (e) => {
    if (e.target === adPopup) {
      adPopup.classList.remove('active');
    }
  });

  // Auto close after 10 seconds
  setTimeout(() => {
    adPopup.classList.remove('active');
  }, 10000);
});
