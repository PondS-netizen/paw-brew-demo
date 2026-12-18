const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

navToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

// กรองหมวดหมู่เมนู
const filterButtons = document.querySelectorAll(".filter-btn");
const menuItems = document.querySelectorAll(".menu-item");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.filter;
    filterButtons.forEach((b) => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    menuItems.forEach((item) => {
      const match = target === "all" || item.dataset.category === target;
      item.hidden = !match;
    });
  });
});

// โมดอลจองที่นั่ง
const modal = document.getElementById("bookingModal");
const openTriggers = [
  document.getElementById("openBookingBtn"),
  document.getElementById("heroBookingBtn"),
  document.getElementById("cardBookingBtn"),
];
const closeBookingBtn = document.getElementById("closeBookingBtn");

function openModal() {
  if (!modal) return;
  modal.hidden = false;
  siteNav?.classList.remove("is-open");
  navToggle?.setAttribute("aria-expanded", "false");
}

function closeModal() {
  if (!modal) return;
  modal.hidden = true;
}

openTriggers.forEach((el) => el?.addEventListener("click", openModal));
closeBookingBtn?.addEventListener("click", closeModal);

modal?.addEventListener("click", (event) => {
  if (event.target.dataset.closeModal === "true") {
    closeModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal && !modal.hidden) {
    closeModal();
  }
});

// ฟอร์มจองที่นั่ง (เดโม่ฝั่งหน้าเว็บ)
const bookingForm = document.getElementById("bookingForm");
const bookingStatus = document.getElementById("bookingStatus");

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(bookingForm);
  const zone = data.get("zone");
  const guests = data.get("guests");
  const pets = data.get("pets");
  bookingStatus.textContent = `บันทึกคำขอเดโม่แล้ว: ${zone} (${guests} ท่าน, น้อง ${pets} ตัว)`;
});

// ฟอร์มติดต่อ
const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = contactForm.elements.name.value.trim();
  const contact = contactForm.elements.contact.value.trim();

  if (!name || !contact) {
    contactStatus.textContent = "กรุณากรอกชื่อและช่องทางติดต่อให้ครบก่อนครับ";
    return;
  }

  contactStatus.textContent = `รับข้อความของ ${name} เรียบร้อยแล้ว`;
  contactForm.reset();
});
