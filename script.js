// Show welcome message when page loads

window.onload = function() {

    alert("👩‍🍳 Welcome to Cooking Guide! Ready to explore recipes?");

};

// Simple form validation

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    form.addEventListener("submit", function (e) {

        e.preventDefault(); // prevent default submission

        let name = document.getElementById("name").value.trim();

        let email = document.getElementById("email").value.trim();

        let message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("⚠️ Please fill in all fields before submitting.");

        } else {

            alert("✅ Thank you, " + name + "! Your message has been sent.");

            form.reset(); // clear the form

        }

    });

});

// Dark/Light mode toggle

function toggleMode() {

    document.body.classList.toggle("dark-mode");

}