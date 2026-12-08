document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 130)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
});

function openModal(id) {
    document.getElementById(id).style.display = 'flex';
}

function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}

function closeBgModal(event, id) {
    if (event.target.id === id) {
        closeModal(id);
    }
}

function toggleTimeline(card) {
    card.classList.toggle('open');
}

function copyEmail() {
    const email = document.getElementById('emailText').innerText;
    navigator.clipboard.writeText(email);
    alert('Email copied: ' + email);
}

function submitContactForm(event) {
    event.preventDefault();
    const name = document.getElementById('userName').value;
    const feedback = document.getElementById('formFeedback');
    feedback.innerText = `Thank you, ${name}! Your message has been received.`;
    event.target.reset();
}