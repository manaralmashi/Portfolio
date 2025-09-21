// ------------------------ Contact Form ------------------------
formElems = document.getElementById('contactForm')

formElems.addEventListener('submit', function (e) {
    e.preventDefault();

    // I’ll add code later for validation and other features, 
    // BUT for now I’m only showing the confirmation message.
    document.getElementById('successMessage').style.display = 'block';

    // Hide the div after 5s
    setTimeout(function () {
        document.getElementById('successMessage').style.display = 'none';
    }, 5000);

    // clear the form
    formElems.reset();
});