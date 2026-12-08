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

function filterSkills(category, btnElement) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');

    const cards = document.querySelectorAll('.skill-card');
    cards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function toggleTimeline(element) {
    element.classList.toggle('open');
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function closeModalOnBg(event, modalId) {
    if (event.target.id === modalId) {
        closeModal(modalId);
    }
}

function copyEmail() {
    const email = document.getElementById('emailText').innerText;
    navigator.clipboard.writeText(email);
    alert('Email copied to clipboard: ' + email);
}

function handleFormSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('senderName').value;
    const status = document.getElementById('formStatus');
    status.innerText = `Thank you, ${name}! Your message has been sent.`;
    event.target.reset();
}