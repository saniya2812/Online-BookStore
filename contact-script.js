function submitForm() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const subject = document.getElementById('subject').value;
    const message = document.getElementById('message').value;

    if (name && email && phone && subject && message) {
        alert(`Thank you, ${name}! Your message regarding "${subject}" has been received.`);
        document.getElementById('contact-form').reset();
    } else {
        alert("Please fill out all fields.");
    }
}
