
document.addEventListener("DOMContentLoaded", () => {

    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        if (body.classList.contains('dark-mode')) {
            themeToggleBtn.textContent = '☀️ Tema Claro';
        } else {
            themeToggleBtn.textContent = '🌙 Tema Escuro';
        }
    });

    const menuToggle = document.getElementById('menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinks.classList.remove('active');
            }
        });
    });

    const form = document.getElementById('contact-form');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const email = document.getElementById('email').value.trim();
        const mensagem = document.getElementById('mensagem').value.trim();

        const errorNome = document.getElementById('error-nome');
        const errorEmail = document.getElementById('error-email');
        const errorMensagem = document.getElementById('error-mensagem');

        errorNome.textContent = '';
        errorEmail.textContent = '';
        errorMensagem.textContent = '';

        let isValid = true;

        if (nome === '') {
            errorNome.textContent = 'Por favor, preencha seu nome.';
            isValid = false;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
            errorEmail.textContent = 'Por favor, preencha seu e-mail.';
            isValid = false;
        } else if (!emailRegex.test(email)) {
            errorEmail.textContent = 'Por favor, insira um e-mail válido.';
            isValid = false;
        }

        if (mensagem === '') {
            errorMensagem.textContent = 'Por favor, digite sua mensagem.';
            isValid = false;
        }

        if (isValid) {
            alert('Mensagem enviada com sucesso! Obrigado pelo contato.');
            form.reset();
        }
    });
});