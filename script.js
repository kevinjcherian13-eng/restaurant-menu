const phone = "7012514843";

function initSite() {
  showPopup();
  updateStatus();
  updateVisitors();
}

function callHotel() {
  window.location.href = "tel:+91" + phone;
}

function openWhatsApp() {
  window.open("https://wa.me/91" + phone, "_blank");
}

/* GOOGLE MAPS – OPENS IN NEXT PAGE */
function openMap() {
  window.open(
    "https://www.google.com/maps/place/Kochi,+Kerala",
    "_blank"
  );
}

function submitForm(e) {
  e.preventDefault();
  alert("Thank you! We will contact you soon.");
}

function showPopup() {
  setTimeout(() => {
    document.getElementById("popup").style.display = "block";
  }, 1200);
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}

function updateStatus() {
  const h = new Date().getHours();
  const status = document.getElementById("status");

  if (h >= 8 && h <= 22) {
    status.textContent = "🟢 We are OPEN now";
    status.style.color = "#2ecc71";
  } else {
    status.textContent = "🔴 We are CLOSED now";
    status.style.color = "#e74c3c";
  }
}

function updateVisitors() {
  let count = localStorage.getItem("visitors");
  if (!count) count = 0;
  count++;
  localStorage.setItem("visitors", count);
  document.getElementById("visitorCount").textContent = count;
}
