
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
const photoButton = document.getElementById("photoButton");

photoInput.addEventListener("change", function () {
    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please select a valid image.");
        return;
    }

    const imageURL = URL.createObjectURL(file);

    profileImage.src = imageURL;

    // Hide button after photo selection
    photoButton.style.display = "none";
});

// AUTOMATIC CURRENT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();
// SCROLL REVEAL
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(section => {
    observer.observe(section);
});
