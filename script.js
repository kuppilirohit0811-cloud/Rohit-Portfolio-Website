// Select the menu icon

const menuIcon = document.getElementById("menuIcon");


// Select the navigation menu

const navLinks = document.getElementById("navLinks");


// Open and close mobile navigation menu

menuIcon.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});

// OPEN CERTIFICATE

function viewCertificate(imagePath) {

    const popup = document.getElementById("certificatePopup");

    const preview = document.getElementById("certificatePreview");

    preview.src = imagePath;

    popup.style.display = "flex";

}


// CLOSE CERTIFICATE

function closeCertificate() {

    const popup = document.getElementById("certificatePopup");

    const preview = document.getElementById("certificatePreview");

    popup.style.display = "none";

    preview.src = "";

}


// CLOSE WHEN CLICKING OUTSIDE IMAGE

document.getElementById("certificatePopup").addEventListener("click", function(event) {

    if (event.target === this) {

        closeCertificate();

    }

});


// CLOSE USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeCertificate();

    }

});

// Select all navigation links

const links = document.querySelectorAll(".nav-links a");


// Close menu after clicking a navigation link

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});