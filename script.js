
// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        navMenu.classList.toggle("active");

        menuToggle.textContent =
            navMenu.classList.contains("active") ? "✕" : "☰";

    });

    // Close navigation after clicking a link
    document.querySelectorAll("#navMenu a").forEach(link => {

        link.addEventListener("click", () => {

            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";

        });

    });

}


// ==========================================
// PROFILE PHOTO UPLOAD
// ==========================================

const photoUpload = document.getElementById("photoUpload");
const profilePhoto = document.getElementById("profilePhoto");
const uploadPhotoButton = document.getElementById("uploadPhotoButton");

if (photoUpload && profilePhoto && uploadPhotoButton) {

    uploadPhotoButton.addEventListener("click", () => {
        photoUpload.click();
    });

    photoUpload.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) {
            return;
        }

        // Check selected file type
        if (!file.type.startsWith("image/")) {

            alert("Please select a valid image file.");

            this.value = "";
            return;

        }

        // Display selected image
        const imageURL = URL.createObjectURL(file);

        const oldURL = profilePhoto.dataset.objectUrl;

        if (oldURL) {
            URL.revokeObjectURL(oldURL);
        }

        profilePhoto.src = imageURL;
        profilePhoto.dataset.objectUrl = imageURL;

    });

}


// ==========================================
// CONTACT FORM
// ==========================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        window.location.href =
            "mailto:mussishaik0824@gmail.com?subject=" +
            subject + "&body=" + body;

    });

}


// ==========================================
// CURRENT YEAR
// ==========================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
