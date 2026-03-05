const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const quoteForm = document.getElementById("quoteForm");
const formStatus = document.getElementById("formStatus");
const scrollTopBtn = document.getElementById("scrollTopBtn");
const slides = Array.from(document.querySelectorAll(".carousel-slide"));
const prevShot = document.getElementById("prevShot");
const nextShot = document.getElementById("nextShot");
const dotsWrap = document.getElementById("carouselDots");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!mainNav.contains(target) && !menuToggle.contains(target)) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const href = anchor.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (quoteForm && formStatus) {
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(quoteForm);
    const name = String(formData.get("name") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const service = String(formData.get("service") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const phoneDigits = phone.replace(/\D/g, "");

    if (!name || !company || !service || phoneDigits.length < 10) {
      formStatus.textContent = "Please fill all required fields and enter a valid phone number.";
      formStatus.classList.add("error");
      return;
    }

    formStatus.classList.remove("error");
    formStatus.textContent = "Opening your email app with the enquiry details...";

    const subject = encodeURIComponent(`Logistics Enquiry - ${company}`);
    const body = encodeURIComponent(
      `Name: ${name}\nCompany: ${company}\nPhone: ${phone}\nService: ${service}\n\nRequirements:\n${message || "N/A"}`
    );

    window.location.href = `mailto:snssupplychainservices@gmail.com?subject=${subject}&body=${body}`;
    quoteForm.reset();
  });
}

if (scrollTopBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 420) {
      scrollTopBtn.classList.add("show");
    } else {
      scrollTopBtn.classList.remove("show");
    }
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

if (slides.length && dotsWrap && prevShot && nextShot) {
  let activeIndex = 0;

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to screenshot ${index + 1}`);
    if (index === 0) dot.classList.add("active");
    dot.addEventListener("click", () => showSlide(index));
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.querySelectorAll("button"));

  function showSlide(index) {
    slides[activeIndex].classList.remove("active");
    dots[activeIndex].classList.remove("active");
    activeIndex = (index + slides.length) % slides.length;
    slides[activeIndex].classList.add("active");
    dots[activeIndex].classList.add("active");
  }

  prevShot.addEventListener("click", () => showSlide(activeIndex - 1));
  nextShot.addEventListener("click", () => showSlide(activeIndex + 1));

  let autoTimer = window.setInterval(() => {
    showSlide(activeIndex + 1);
  }, 4000);

  const pauseAuto = () => {
    window.clearInterval(autoTimer);
    autoTimer = window.setInterval(() => {
      showSlide(activeIndex + 1);
    }, 4000);
  };

  prevShot.addEventListener("click", pauseAuto);
  nextShot.addEventListener("click", pauseAuto);
  dots.forEach((dot) => dot.addEventListener("click", pauseAuto));
}
