document.getElementById("year").textContent = new Date().getFullYear();

const furcareGalleries = {
  web: [
    {
      src: "webimage/dashboard.jpg",
      title: "Admin Dashboard",
      desc: "Real-time overview of users, pending bookings, pets, and weekly sales, with AI-assisted revenue forecasting and trend charts.",
    },
    {
      src: "webimage/pets.png",
      title: "Pet Records",
      desc: "Searchable registry of every boarded pet, including breed, gender, weight, birthdate, and assigned cage type.",
    },
    {
      src: "webimage/Accepted.jpg",
      title: "Approved Bookings — Check-In",
      desc: "Live queue of approved reservations with one-tap check-in and status tracking for boarding and grooming services.",
    },
    {
      src: "webimage/BookingRep.jpg",
      title: "Booking Reports",
      desc: "Filterable audit log of processed bookings, showing approval and rejection status by pet, owner, and service.",
    },
    {
      src: "webimage/SalesRep.jpg",
      title: "Approved Bookings — Checked-Out",
      desc: "Historical view of completed stays, showing room type, duration, and final booking status.",
    },
    {
      src: "webimage/PetCheckout.jpg",
      title: "Pet Checkout Summary",
      desc: "Itemized payment breakdown showing total amount, down payment, and remaining balance before a pet is released.",
    },
    {
      src: "webimage/PetExtend.jpg",
      title: "Stay Extension",
      desc: "Tool for extending a pet's boarding period by day or hour, with updated check-in and check-out scheduling.",
    },
    {
      src: "webimage/Transaction.jpg",
      title: "Checkout Complete",
      desc: "Final confirmation screen summarizing the balance collected and the updated booking and payment status.",
    },
    {
      src: "webimage/SalesRep.jpg",
      title: "Sales Reports",
      desc: "Full transaction ledger with payment method, balance, and checkout status, filterable by date and booking type.",
    },
    {
      src: "webimage/receipt.jpg",
      title: "Digital Receipt",
      desc: "Auto-generated receipt with itemized charges, down payment, and payment confirmation for the customer.",
    },
  ],
  mobile: [
    {
      src: "appimage/Registration.jpg",
      title: "Create Account",
      desc: "Customer sign-up screen collecting name, email, password, contact number, and address details.",
    },
    {
      src: "appimage/Login.jpg",
      title: "Login",
      desc: "Returning customer sign-in screen with email/password fields and a forgot password link.",
    },
    {
      src: "appimage/Getstarted.jpg",
      title: "Services Home",
      desc: "Main services hub with quick actions to book a stay or register a pet, plus facility highlights and payment info.",
    },
    {
      src: "appimage/Landing.jpg",
      title: "Landing Page",
      desc: "Welcome screen introducing the Furry Tails online booking system before entering the app.",
    },
    {
      src: "appimage/Profile.jpg",
      title: "Profile",
      desc: "Customer account settings for personal information, profile photo, password, and contact details.",
    },
    {
      src: "appimage/Petprof.jpg",
      title: "Register Pet — Basic Info",
      desc: "Pet profile setup capturing photo, name, type, breed, gender, weight, and date of birth.",
    },
    {
      src: "appimage/Petprof2.jpg",
      title: "Register Pet — Feeding Details",
      desc: "Vaccination record upload plus optional feeding schedule and preferred food brand for the pet.",
    },
    {
      src: "appimage/Bookingform2.jpg",
      title: "Booking Form — Service & Dates",
      desc: "Service selection between boarding and grooming, with check-in/check-out dates and pet selection.",
    },
    {
      src: "appimage/BookingForm.jpg",
      title: "Booking Form — Payment",
      desc: "Down payment step with GCASH account details, amount paid, receipt upload, and boarding waiver.",
    },
    {
      src: "appimage/BookingDetails.jpg",
      title: "Booking Details",
      desc: "Full booking overview including status, owner information, and pet information for a submitted reservation.",
    },
    {
      src: "appimage/Mybookings.jpg",
      title: "My Bookings",
      desc: "Customer's booking history with status tracking (Pending, Approved) and a shortcut to start a new booking.",
    },
  ],
  socialmedia: [
    {
      src: "graphicimage/image1.jpg",
      title: "4-in-1 SmartPOS Promo — Retail",
      desc: "Lifestyle ad promoting the 4-in-1 SmartPOS bundle (POS, e-shop, website, blog), highlighting the daily rate, multi-channel order sources, and accepted payment methods.",
    },
    {
      src: "graphicimage/image2.jpg",
      title: "SmartPOS Pricing Tiers",
      desc: "Winter-themed ad breaking down SmartPOS subscription tiers — software-only, complete business solution, and multi-POS — with per-day and 6-month billed pricing.",
    },
    {
      src: "graphicimage/image3.jpg",
      title: "POS Backup & Storage Service",
      desc: "Tropical-themed ad for an add-on backup and storage service, listing unlimited storage and uninterrupted backups at a flat monthly rate.",
    },
    {
      src: "graphicimage/image4.jpg",
      title: "4-in-1 SmartPOS Promo — Lifestyle",
      desc: "Alternate lifestyle creative for the same 4-in-1 SmartPOS offer, reinforcing business protection messaging alongside pricing and payment details.",
    },
    {
      src: "graphicimage/image5.jpg",
      title: "SmartPOS Software-Only Offer — v1",
      desc: "Beach-themed limited-time ad for the software-only SmartPOS plan, featuring a discounted daily rate, real-time reporting callout, and promo validity dates.",
    },
    {
      src: "graphicimage/image6.jpg",
      title: "SmartPOS Software-Only Offer — v2",
      desc: "Companion creative for the same software-only promo, swapping in a new model and copy emphasizing real-time notifications and dynamic security pricing.",
    },
  ],
};

let galleryIndex = 0;
let activeGalleryKey = "web";
const galleryModal = document.getElementById("galleryModal");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navOverlay = document.querySelector(".nav-overlay");
const navLinks = document.querySelectorAll(".nav__link");

function syncBodyScrollLock() {
  const isGalleryOpen = galleryModal.classList.contains("is-open");
  const isNavOpen = document.body.classList.contains("nav-open");
  document.body.style.overflow = isGalleryOpen || isNavOpen ? "hidden" : "";
}

function renderGallery() {
  const list = furcareGalleries[activeGalleryKey];
  const item = list[galleryIndex];
  document.getElementById("galleryImage").src = item.src;
  document.getElementById("galleryImage").alt = item.title;
  document.getElementById("galleryTitle").textContent = item.title;
  document.getElementById("galleryDesc").textContent = item.desc;
  document.getElementById("galleryCount").textContent =
    galleryIndex + 1 + " / " + list.length;
}

function openGallery(index, key = "web") {
  if (!furcareGalleries[key] || !furcareGalleries[key].length) return;
  setNavOpen(false);
  activeGalleryKey = key;
  galleryIndex = Math.max(0, Math.min(index, furcareGalleries[key].length - 1));
  renderGallery();
  galleryModal.classList.add("is-open");
  syncBodyScrollLock();
}

function closeGallery() {
  galleryModal.classList.remove("is-open");
  syncBodyScrollLock();
}

function stepGallery(delta) {
  const list = furcareGalleries[activeGalleryKey];
  galleryIndex = (galleryIndex + delta + list.length) % list.length;
  renderGallery();
}

const galleryFrame = document.querySelector(".gallery-modal__frame");
let touchStartX = 0;

if (galleryFrame) {
  galleryFrame.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].screenX;
    },
    { passive: true },
  );

  galleryFrame.addEventListener(
    "touchend",
    (e) => {
      if (!galleryModal.classList.contains("is-open")) return;
      const deltaX = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(deltaX) < 50) return;
      stepGallery(deltaX < 0 ? 1 : -1);
    },
    { passive: true },
  );
}

document.addEventListener("keydown", (e) => {
  if (!galleryModal.classList.contains("is-open")) return;
  if (e.key === "Escape") closeGallery();
  if (e.key === "ArrowRight") stepGallery(1);
  if (e.key === "ArrowLeft") stepGallery(-1);
});

function setNavOpen(isOpen) {
  if (!navToggle) return;
  navToggle.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("nav-open", isOpen);
  if (nav) {
    nav.setAttribute("aria-hidden", String(!isOpen));
  }
  if (navOverlay) {
    navOverlay.tabIndex = isOpen ? 0 : -1;
  }
  syncBodyScrollLock();
}

if (navToggle && nav && navOverlay) {
  nav.setAttribute("aria-hidden", "true");
  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });

  navOverlay.addEventListener("click", () => {
    setNavOpen(false);
  });

  nav.addEventListener("click", (event) => {
    const clickedLink = event.target.closest(".nav__link");
    if (clickedLink && window.innerWidth <= 600) {
      setNavOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && galleryModal.classList.contains("is-open"))
      return;
    if (e.key === "Escape") setNavOpen(false);
  });

  window.addEventListener("hashchange", () => {
    setNavOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 600) setNavOpen(false);
  });
}

window.addEventListener("load", () => {
  const loader = document.querySelector(".page-loader");
  window.setTimeout(() => {
    document.body.classList.add("is-loaded");
    document.body.classList.remove("is-loading");

    window.setTimeout(() => {
      if (loader) loader.remove();
    }, 600);
  }, 2400);
});
{
  "rewrites" [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}