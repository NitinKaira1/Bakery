// Example: simple alert for testing order clicks
document.querySelectorAll('.btn').forEach(button => {
  button.addEventListener('click', (e) => {
    if (button.textContent.includes("Order Now")) {
      e.preventDefault();
      alert("Thank you for your interest! Online ordering is coming soon.");
    }
  });
});

// Smooth scroll fallback for older browsers
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.startsWith("#") && targetId.length > 1) {
      e.preventDefault();
      document.querySelector(targetId).scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});

document.querySelectorAll('.order-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const product = btn.dataset.product;
    const phone = "919315971704"; // Your bakery WhatsApp number
    const message = `Hi, I’d like to order a ${product} from Sweet Treats Bakery.`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  });
});
