document.addEventListener("DOMContentLoaded", () => {
  // 🔍 Search filter
  const searchBar = document.getElementById("searchBar");
  const eventCards = document.querySelectorAll(".event-card");

  if (searchBar) {
    searchBar.addEventListener("keyup", function(e) {
      let value = e.target.value.toLowerCase();
      eventCards.forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(value) ? "block" : "none";
      });
    });
  }

  // 📩 Newsletter form
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function(e) {
      e.preventDefault();
      alert("✅ Thank you for subscribing! You'll get updates soon.");
      this.reset();
    });
  }
});
