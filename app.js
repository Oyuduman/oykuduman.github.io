document.getElementById('copy-email-btn').addEventListener('click', function() {
    const email = "oykuduman5775@gmail.com"; // Buraya kendi e-posta adresini yaz
    navigator.clipboard.writeText(email).then(() => {
        const message = document.getElementById('copy-message');
        message.classList.remove('hidden');
        setTimeout(() => {
            message.classList.add('hidden');
        }, 3000);
    });
});