
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

// CLOSE MENU AFTER CLICK
document.querySelectorAll("#navMenu a").forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
    });
});

// PROFILE PHOTO PREVIEW
const photoInput = document.getElementById("photoInput");
const profileImage = document.getElementById("profileImage");

photoInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select an image file.");
        return;
    }

    const imageURL = URL.createObjectURL(file);
    profileImage.src = imageURL;
});

// AUTOMATIC CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
