document.addEventListener('DOMContentLoaded', function () {

    // ---------- CANVAS DE PARTÍCULAS ----------
    const canvas = document.getElementById('particleCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const maxParticles = 60;

        function resizeCanvas() {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.size = Math.random() * 3 + 1;
                this.speedX = (Math.random() - 0.5) * 0.8;
                this.speedY = (Math.random() - 0.5) * 0.8;
                this.opacity = Math.random() * 0.5 + 0.1;
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) { this.reset(); }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(233, 68, 96, ${this.opacity})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < maxParticles; i++) { particles.push(new Particle()); }
        function animateParticles() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animateParticles);
        }
        animateParticles();
    }

    // ---------- ANIMAÇÃO DE ENTRADA ----------
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visivel'); });
    }, { threshold: 0.15 });
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // ---------- MENU MOBILE ----------
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    menuToggle.addEventListener('click', function () {
        const expanded = navLinks.classList.toggle('ativo');
        menuToggle.setAttribute('aria-expanded', expanded);
        menuToggle.textContent = expanded ? '✕' : '☰';
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('ativo')) {
                navLinks.classList.remove('ativo');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.textContent = '☰';
            }
        });
    });

    // ---------- FAQ ACCORDION ----------
    document.querySelectorAll('.faq-item').forEach(item => {
        const btn = item.querySelector('.faq-pergunta');
        btn.addEventListener('click', () => {
            document.querySelectorAll('.faq-item').forEach(outro => {
                if (outro !== item && outro.classList.contains('aberto')) {
                    outro.classList.remove('aberto');
                    outro.querySelector('.faq-pergunta').setAttribute('aria-expanded', 'false');
                }
            });
            const aberto = item.classList.toggle('aberto');
            btn.setAttribute('aria-expanded', aberto);
        });
    });

    // ---------- NEWSLETTER ----------
    const formNewsletter = document.getElementById('formNewsletter');
    const msgSucesso = document.getElementById('msgSucesso');
    formNewsletter.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = document.getElementById('emailInput').value.trim();
        if (email && email.includes('@') && email.includes('.')) {
            msgSucesso.classList.add('visivel');
            formNewsletter.reset();
            setTimeout(() => { msgSucesso.classList.remove('visivel'); }, 5000);
        } else {
            alert('Por favor, insira um e-mail válido.');
        }
    });

    // ---------- UPLOAD DE FOTO ----------
    const cadFotoInput = document.getElementById('cadFoto');
    const previewFoto = document.getElementById('previewFoto');
    let fotoBase64 = '';

    if (cadFotoInput) {
        cadFotoInput.addEventListener('change', function () {
            const file = cadFotoInput.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function (e) {
                    fotoBase64 = e.target.result;
                    previewFoto.innerHTML = `<img src="${fotoBase64}" alt="Prévia da foto">`;
                    previewFoto.style.border = 'none';
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // ---------- SISTEMA DE LOGIN LOCAL COM SENHA FORTE ----------
    const formCadastro = document.getElementById('formCadastro');
    const formLogin = document.getElementById('formLogin');
    const cadMsg = document.getElementById('cadMsg');
    const loginMsg = document.getElementById('loginMsg');
    const senhaFeedback = document.getElementById('senhaFeedback');

    function validarSenhaForte(senha) {
        const minCaracteres = 8;
        const temMaiuscula = /[A-Z]/.test(senha);
        const temMinuscula = /[a-z]/.test(senha);
        const temNumero = /[0-9]/.test(senha);
        const temEspecial = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(senha);
        if (senha.length < minCaracteres) return 'A senha deve ter pelo menos 8 caracteres.';
        if (!temMaiuscula) return 'A senha deve conter pelo menos uma letra maiúscula.';
        if (!temMinuscula) return 'A senha deve conter pelo menos uma letra minúscula.';
        if (!temNumero) return 'A senha deve conter pelo menos um número.';
        if (!temEspecial) return 'A senha deve conter pelo menos um caractere especial (ex: !@#$%).';
        return null;
    }

    function salvarUsuario(email, senha, foto) {
        const usuarios = JSON.parse(localStorage.getItem('trilhaTechUsuarios')) || [];
        const existeEmail = usuarios.find(u => u.email === email);
        if (existeEmail) return { sucesso: false, mensagem: '⚠️ Este e-mail já está cadastrado.' };
        usuarios.push({ email, senha, foto: foto || '' });
        localStorage.setItem('trilhaTechUsuarios', JSON.stringify(usuarios));
        return { sucesso: true, mensagem: '✅ Cadastro realizado com sucesso!' };
    }

    function autenticarUsuario(email, senha) {
        const usuarios = JSON.parse(localStorage.getItem('trilhaTechUsuarios')) || [];
        return usuarios.find(u => u.email === email && u.senha === senha);
    }

    if (formCadastro) {
        const cadSenhaInput = document.getElementById('cadSenha');
        cadSenhaInput.addEventListener('input', function () {
            const senha = cadSenhaInput.value;
            const erro = validarSenhaForte(senha);
            if (senha.length === 0) {
                senhaFeedback.textContent = '';
            } else if (erro) {
                senhaFeedback.textContent = erro;
                senhaFeedback.style.color = '#e94560';
            } else {
                senhaFeedback.textContent = '✅ Senha forte!';
                senhaFeedback.style.color = '#2ecc71';
            }
        });

        formCadastro.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('cadEmail').value.trim();
            const senha = cadSenhaInput.value.trim();
            if (!email || !senha) { cadMsg.textContent = 'Preencha todos os campos.'; cadMsg.style.color = 'red'; return; }
            const erroSenha = validarSenhaForte(senha);
            if (erroSenha) { cadMsg.textContent = erroSenha; cadMsg.style.color = 'red'; return; }
            const resultado = salvarUsuario(email, senha, fotoBase64);
            cadMsg.textContent = resultado.mensagem;
            cadMsg.style.color = resultado.sucesso ? 'green' : 'orange';
            if (resultado.sucesso) {
                formCadastro.reset();
                senhaFeedback.textContent = '';
                previewFoto.innerHTML = '';
                fotoBase64 = '';
                // Salva sessão atual
                localStorage.setItem('trilhaTechLogado', JSON.stringify({ email, foto: fotoBase64 }));
                setTimeout(() => { window.location.href = 'perfil.html'; }, 1500);
            }
        });
    }

    if (formLogin) {
        formLogin.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value.trim();
            const senha = document.getElementById('loginSenha').value.trim();
            const usuario = autenticarUsuario(email, senha);
            if (usuario) {
                loginMsg.textContent = `✅ Bem-vindo(a), ${email.split('@')[0]}!`;
                loginMsg.style.color = 'green';
                formLogin.reset();
                localStorage.setItem('trilhaTechLogado', JSON.stringify({ email: usuario.email, foto: usuario.foto || '' }));
                setTimeout(() => { window.location.href = 'perfil.html'; }, 1000);
            } else {
                loginMsg.textContent = '❌ E-mail ou senha incorretos.';
                loginMsg.style.color = 'red';
            }
        });
    }

    // ---------- EXIBIR PERFIL NA NAVBAR ----------
    function atualizarNavbar() {
        const logado = JSON.parse(localStorage.getItem('trilhaTechLogado'));
        const navPerfil = document.getElementById('navPerfil');
        const navAvatar = document.getElementById('navAvatar');
        const navNome = document.getElementById('navNome');
        if (logado && logado.email) {
            navPerfil.style.display = 'block';
            if (logado.foto) {
                navAvatar.src = logado.foto;
            } else {
                navAvatar.src = 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22%3E%3Ccircle cx=%2250%22 cy=%2250%22 r=%2250%22 fill=%22%23e94560%22/%3E%3Ctext x=%2250%22 y=%2268%22 font-size=%2250%22 text-anchor=%22middle%22 fill=%22white%22%3E👤%3C/text%3E%3C/svg%3E';
            }
            navNome.textContent = logado.email.split('@')[0];
        }
    }
    atualizarNavbar();

    // ---------- FORMULÁRIO DE CONTATO ----------
    const formContato = document.getElementById('formContato');
    const contatoMsg = document.getElementById('contatoMsg');
    if (formContato) {
        formContato.addEventListener('submit', function (e) {
            e.preventDefault();
            const nome = document.getElementById('nomeContato').value.trim();
            const email = document.getElementById('emailContato').value.trim();
            const mensagem = document.getElementById('mensagemContato').value.trim();
            if (nome && email && mensagem) {
                contatoMsg.textContent = '✅ Mensagem enviada com sucesso! Entraremos em contato em breve.';
                contatoMsg.style.color = 'green';
                formContato.reset();
                setTimeout(() => { contatoMsg.textContent = ''; }, 5000);
            } else {
                contatoMsg.textContent = 'Por favor, preencha todos os campos.';
                contatoMsg.style.color = 'red';
            }
        });
    }

    // ---------- BOTÃO VOLTAR AO TOPO ----------
    const btnTopo = document.getElementById('btnTopo');
    function verificarScroll() {
        if (window.scrollY > 600) { btnTopo.classList.add('visivel'); } else { btnTopo.classList.remove('visivel'); }
    }
    window.addEventListener('scroll', verificarScroll, { passive: true });
    btnTopo.addEventListener('click', () => { window.scrollTo({ top: 0, behavior: 'smooth' }); });

    // ---------- ANIMAÇÃO SUAVE AO ROLAR ----------
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.getBoundingClientRect().top + window.pageYOffset - 70;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

    verificarScroll();
});