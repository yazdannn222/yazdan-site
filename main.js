// Theme switch and save in localStorage
const themeButton = document.getElementById("theme-toggle");
const body = document.body;

function setTheme(mode) {
  if (mode === "dark") {
    body.classList.add("dark-mode");
    if (themeButton) {
      themeButton.innerHTML = '<i class="fas fa-sun"></i>';
    }
    localStorage.setItem("theme", "dark");
  } else {
    body.classList.remove("dark-mode");
    if (themeButton) {
      themeButton.innerHTML = '<i class="fas fa-moon"></i>';
    }
    localStorage.setItem("theme", "light");
  }
}

const savedTheme = localStorage.getItem("theme");
if (savedTheme) {
  setTheme(savedTheme);
} else {
  setTheme("light");
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    const isDark = body.classList.contains("dark-mode");
    setTheme(isDark ? "light" : "dark");
  });
}

// Typing text effect
function typeWriter(element, words, typingSpeed = 90, deletingSpeed = 45, pause = 1500) {
  if (!element || !words || !words.length) return;

  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      element.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      element.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? deletingSpeed : typingSpeed;

    if (!isDeleting && charIndex === currentWord.length) {
      speed = pause;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  type();
}

// Change header style on scroll
const header = document.getElementById("header");

window.addEventListener("scroll", () => {
  if (header) {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
});

// Show back to top button
const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (backToTopButton) {
    if (window.scrollY > 300) {
      backToTopButton.classList.add("show");
    } else {
      backToTopButton.classList.remove("show");
    }
  }
});

if (backToTopButton) {
  backToTopButton.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

// Show elements when scrolling
const animatedElements = document.querySelectorAll(".fade-up, .fade-in");

function revealOnScroll() {
  animatedElements.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add("show");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// Animate skill bars when visible
const skillProgressBars = document.querySelectorAll(".skill-progress");

function animateSkillBars() {
  skillProgressBars.forEach((bar) => {
    const barTop = bar.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (barTop < windowHeight - 80) {
      bar.classList.add("animate");
    }
  });
}

window.addEventListener("scroll", animateSkillBars);
window.addEventListener("load", animateSkillBars);

// Start typing effects after page load
document.addEventListener("DOMContentLoaded", () => {
  const heroTyping = document.getElementById("hero-typing");
  const followTyping = document.getElementById("follow-typing");
  const skillsTyping = document.getElementById("skills-typing");
  const skillsChartTyping = document.getElementById("skills-chart-typing");
  const projectsTyping = document.getElementById("projects-typing");
  const blogTyping = document.getElementById("blog-typing");
  const contactTyping = document.getElementById("contact-typing");

  typeWriter(heroTyping, [
    "سلام من یزدانم !",
    "دانش‌آموز پژوهشگر",
    "علاقه‌مند به برنامه‌نویسی"
  ]);

  typeWriter(followTyping, [
    "ما را دنبال کنید",
    "راه‌های ارتباط با من",
    "شبکه‌های اجتماعی من"
  ], 85, 40, 1300);

  typeWriter(skillsTyping, [
    "مهارت های من",
    "مسیر یادگیری من در برنامه‌نویسی",
    "نگاهی به توانایی های فنی من"
  ], 85, 40, 1400);

  typeWriter(skillsChartTyping, [
    "نمودار مهارت های من",
    "سطح فعلی دانش فنی من",
    "درصد تسلط من بر تکنولوژی ها"
  ], 85, 40, 1400);

  typeWriter(projectsTyping, [
    "پروژه های من",
    "ساخته های من با کد",
    "نمونه کارهای توسعه وب"
  ], 85, 40, 1400);

  typeWriter(blogTyping, [
    "وبلاگ من",
    "نوشته هایی درباره برنامه‌نویسی",
    "تجربه ها، یادگیری ها و ایده ها"
  ], 85, 40, 1400);

  typeWriter(contactTyping, [
    "تماس با من",
    "ارتباط سریع و مستقیم",
    "برای همکاری و گفتگو تماس بگیر"
  ], 85, 40, 1400);
});
