
  document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault(); // prevent actual form submission

    // Show the notification
    const notification = document.getElementById("notification");
    notification.style.display = "block";

    // Optional: Hide the message after 3 seconds
    setTimeout(() => {
      notification.style.display = "none";
    }, 3000);

    // Optional: Clear form inputs
    this.reset();
  });

