/*  DOM References */
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navLinkEls = document.querySelectorAll(".nav-link");
const cartCount = document.getElementById("cartCount");
const cartToast = document.getElementById("cartToast");
const toastMsg = document.getElementById("toastMsg");
const backTop = document.getElementById("backTop");
const foodGrid = document.getElementById("foodGrid");
const chips = document.querySelectorAll(".chip");
const contactForm = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");
const newsletterForm = document.getElementById("newsletterForm");

/* State */
let cartItemCount = 0;
let toastTimer = null;

/* 
   NAVBAR — Scroll effect & active link highlighting
  */
function handleScroll() {
  const scrollY = window.scrollY;

  /* Sticky style */
  navbar.classList.toggle("scrolled", scrollY > 20);

  /* Back-to-top visibility */
  backTop.classList.toggle("visible", scrollY > 400);

  /* Highlight active nav section */
  const sections = document.querySelectorAll("section[id]");
  let currentSection = "";

  sections.forEach((sec) => {
    if (scrollY >= sec.offsetTop - 120) {
      currentSection = sec.getAttribute("id");
    }
  });

  navLinkEls.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
}

window.addEventListener("scroll", handleScroll, { passive: true });
handleScroll(); // run once on load

/* 
   MOBILE MENU — Hamburger toggle
  */
hamburger.addEventListener("click", () => {
  const isOpen = hamburger.classList.toggle("open");
  navLinks.classList.toggle("open", isOpen);
  hamburger.setAttribute("aria-expanded", isOpen);
  document.body.style.overflow = isOpen ? "hidden" : "";
});

/* Close mobile menu when a link is clicked */
navLinkEls.forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  });
});

/* Close on outside click */
document.addEventListener("click", (e) => {
  if (
    navLinks.classList.contains("open") &&
    !navLinks.contains(e.target) &&
    !hamburger.contains(e.target)
  ) {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
    document.body.style.overflow = "";
  }
});

/* 
   SMOOTH SCROLL — For all in-page anchor links
  */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (e) => {
    const targetId = anchor.getAttribute("href");
    if (targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();
    const offset = navbar.offsetHeight + 8;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({ top, behavior: "smooth" });
  });
});

/* 
    CART — Add to cart with count & toast notification
  */

/** Show the cart toast notification */
function showToast(itemName) {
  toastMsg.textContent = `"${itemName}" added to cart!`;
  cartToast.classList.add("show");

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    cartToast.classList.remove("show");
  }, 3000);
}

/** Animate the cart count badge */
function animateCartCount() {
  cartCount.style.transform = "scale(1.5)";
  cartCount.style.transition = "transform 0.2s cubic-bezier(.34,1.56,.64,1)";
  setTimeout(() => {
    cartCount.style.transform = "scale(1)";
  }, 250);
}

/* Delegate click events to all "Add to Cart" buttons */
document.addEventListener("click", (e) => {
  const btn = e.target.closest(".add-cart-btn");
  if (!btn) return;

  const name = btn.dataset.name || "Item";
  const price = btn.dataset.price || "0.00";

  /* Increment counter */
  cartItemCount++;
  cartCount.textContent = cartItemCount;
  animateCartCount();

  /* Show toast */
  showToast(name);

  /* Visual feedback on the button itself */
  const span = btn.querySelector("span");
  span.textContent = "✓ Added";
  btn.classList.add("added");
  btn.disabled = true;

  setTimeout(() => {
    span.textContent = "+ Add";
    btn.classList.remove("added");
    btn.disabled = false;
  }, 1800);

  console.log(
    `🛒 Cart update — Added: ${name} ($${price}) | Total items: ${cartItemCount}`,
  );
});

/* Cart button click — visual feedback */
document.getElementById("cartBtn").addEventListener("click", () => {
  if (cartItemCount === 0) {
    showToast("Your cart is empty — add some dishes!");
  } else {
    showToast(
      `You have ${cartItemCount} item${cartItemCount > 1 ? "s" : ""} in your cart.`,
    );
  }
});

/* 
    CATEGORY FILTER — Filter food cards by category chip
  */
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    /* Update active chip */
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");

    const filter = chip.dataset.filter;
    const cards = foodGrid.querySelectorAll(".food-card");

    cards.forEach((card, i) => {
      const cat = card.dataset.category;
      const show = filter === "all" || cat === filter;

      if (show) {
        card.classList.remove("hidden");
        /* Stagger reveal animation */
        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";
        setTimeout(() => {
          card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
          card.style.opacity = "1";
          card.style.transform = "translateY(0)";
        }, i * 60);
      } else {
        card.classList.add("hidden");
        card.style.opacity = "1";
        card.style.transform = "translateY(0)";
      }
    });
  });
});

/* 
   CONTACT FORM — Validation & success feedback
  */
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const fname = contactForm.querySelector("#fname").value.trim();
  const lname = contactForm.querySelector("#lname").value.trim();
  const email = contactForm.querySelector("#email").value.trim();
  const message = contactForm.querySelector("#message").value.trim();

  /* Basic validation */
  if (!fname || !lname) {
    shakeField(contactForm.querySelector("#fname"));
    return;
  }

  if (!email || !email.includes("@") || !email.includes(".")) {
    shakeField(contactForm.querySelector("#email"));
    return;
  }

  if (!message) {
    shakeField(contactForm.querySelector("#message"));
    return;
  }

  /* Simulate submission */
  const submitBtn = contactForm.querySelector('button[type="submit"]');
  submitBtn.textContent = "Sending…";
  submitBtn.disabled = true;

  setTimeout(() => {
    contactForm.reset();
    formSuccess.classList.add("show");
    submitBtn.textContent = "Send Message ✦";
    submitBtn.disabled = false;

    setTimeout(() => formSuccess.classList.remove("show"), 5000);
  }, 1200);
});

/** Shake animation for invalid fields */
function shakeField(field) {
  if (!field) return;
  field.style.animation = "none";
  field.style.borderColor = "#C84B2F";
  field.style.boxShadow = "0 0 0 3px rgba(200,75,47,.2)";

  /* Add shake via temporary class */
  field.style.transition = "transform 0.08s ease";
  let count = 0;
  const interval = setInterval(() => {
    field.style.transform =
      count % 2 === 0 ? "translateX(-5px)" : "translateX(5px)";
    count++;
    if (count > 5) {
      clearInterval(interval);
      field.style.transform = "translateX(0)";
      setTimeout(() => {
        field.style.borderColor = "";
        field.style.boxShadow = "";
      }, 1500);
    }
  }, 60);

  field.focus();
}

/* 
    NEWSLETTER FORM
  */
newsletterForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const input = newsletterForm.querySelector('input[type="email"]');
  const email = input.value.trim();

  if (!email || !email.includes("@") || !email.includes(".")) {
    input.style.borderColor = "rgba(255,255,255,.8)";
    input.focus();
    return;
  }

  const btn = newsletterForm.querySelector("button");
  btn.textContent = "✓ Subscribed!";
  btn.disabled = true;
  input.value = "";

  setTimeout(() => {
    btn.textContent = "Subscribe";
    btn.disabled = false;
  }, 4000);
});

/* 
   BACK TO TOP
  */
backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

/* 
   SCROLL ANIMATIONS — Fade-up on viewport entry
  */
function initScrollAnimations() {
  /* Sections & elements to animate */
  const targets = [
    ".food-card",
    ".step",
    ".testimonial-card",
    ".about-img-stack",
    ".about-text-col",
    ".contact-info",
    ".contact-form-wrap",
    ".hero-text",
    ".hero-visual",
    ".section-header",
    ".footer-brand",
    ".footer-links-col",
  ];

  const allTargets = document.querySelectorAll(targets.join(","));
  allTargets.forEach((el) => el.classList.add("fade-up"));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          /* Small stagger per card in a grid */
          const delay = entry.target.closest(
            ".food-grid, .testimonials-grid, .steps-grid, .footer-inner",
          )
            ? Array.from(entry.target.parentElement.children).indexOf(
                entry.target,
              ) * 80
            : 0;

          setTimeout(() => {
            entry.target.classList.add("visible");
          }, delay);

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  allTargets.forEach((el) => observer.observe(el));
}

/*  MISC — Hover effect on food images (tilt)
 */
function initCardTilt() {
  document.querySelectorAll(".food-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; /* -0.5 to 0.5 */
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      card.style.transform = `
        translateY(-6px)
        rotateX(${(-y * 5).toFixed(2)}deg)
        rotateY(${(x * 5).toFixed(2)}deg)
      `;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      card.style.transition = "transform 0.4s ease";
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initScrollAnimations();
  initCardTilt();
  console.log("🍽️  Foodie Box — loaded and ready!");
});
