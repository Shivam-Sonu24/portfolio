// Future interactivity can go here (like dark mode or dynamic project loading).
document.addEventListener("DOMContentLoaded", () => {
  const img = document.querySelector(".blob-frame img");
  if (img) {
    img.addEventListener("error", () => {
      img.style.display = "none";
    });
  }
});
