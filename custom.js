// Live Date & Time
function showTime() {
    const now = new Date();
    const date = now.toDateString();
    const time = now.toLocaleTimeString();
    document.getElementById("clock").innerHTML =
        date + " | " + time;
}
setInterval(showTime, 1000);
showTime();
// Contact Form
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let subject = document.getElementById("subject").value;
    let message = document.getElementById("message").value;
    let file = document.getElementById("file").files[0];

    if (name && email && subject && message) {
        document.getElementById("status").innerHTML =
            "Thank you, " + name + "! Your message has been submitted successfully.";

        // Reset form
        this.reset();
    } else {
        document.getElementById("status").innerHTML =
            "Please fill all required fields.";
    }
});