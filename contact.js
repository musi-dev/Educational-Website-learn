

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from submitting

    // Clear previous errors
    document.getElementById("nameerror").textContent = "";
    document.getElementById("emailerror").textContent = "";
    document.getElementById("messageerror").textContent = "";

    // Get input values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    let valid= true;

    // Name validation
    if (name === "") {
        document.getElementById("nameerror").textContent = "Name is required.";
       valid=false;
    }

    // Email validation using regex
    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/i;
    if (email === "") {
        document.getElementById("emailerror").textContent = "Email is required.";
       valid=false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailerror").textContent = "Enter a valid email.";
         valid=false;
    }

    // Message validation
    if (message === "") {
        document.getElementById("messageerror").textContent = "Message cannot be empty.";
        valid=false;
    }

    // Submit if no errors
    if (valid) {
        alert("Form submitted successfully!");
        // You can submit the form manually or use AJAX here
        // this.submit(); // Uncomment to allow real form submission
    }
});
