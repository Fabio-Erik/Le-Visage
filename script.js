document.addEventListener('DOMContentLoaded', function() {

    // ================= Formulário de Contato =================
    function showToast(message) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.add('show');

        // Esconde após 5 segundos
        setTimeout(() => {
            toast.classList.remove('show');
        }, 5000);
    }

    const form = document.getElementById('form-contato');
    if(form){
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showToast("Le Visage agradece!");
            this.reset();
        });
    }

    // ================= Carousel Principal =================
    const items = document.querySelectorAll('.carousel-item');
    const dots = document.querySelectorAll('.dot');
    let index = 0;
    const intervalTime = 3000; // 3 segundos

    // Função para mostrar slide e atualizar bolinhas
    function showSlide(i) {
        items.forEach((item, idx) => {
            item.classList.remove('active');
            dots[idx].classList.remove('active');
        });
        items[i].classList.add('active');
        dots[i].classList.add('active');
    }

    // Avanço automático
    function nextSlide() {
        index = (index + 1) % items.length;
        showSlide(index);
    }

    // Intervalo automático
    let slideInterval = setInterval(nextSlide, intervalTime);

    // Clique nas bolinhas
    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            index = parseInt(dot.dataset.index);
            showSlide(index);
            // Reinicia o intervalo ao clicar
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, intervalTime);
        });
    });

    // Inicializa o primeiro slide
    showSlide(index);

    // ================= Vídeo de Fundo =================
    const video = document.getElementById('video-bg');
    if (video) {
        video.addEventListener('play', function() {
            video.playbackRate = 0.5;
        });

        video.play().catch(() => {
            console.log("Autoplay bloqueado, usuário precisa interagir para iniciar o vídeo.");
        });
    }

    // ================= Carousel Procedimentos =================
    (function () {
    const carousel = document.querySelector('.carousel-procedimentos');
    if (!carousel) return;

    const track = carousel.querySelector('.carousel-track-proc');
    const items = Array.from(carousel.querySelectorAll('.carousel-item-proc'));
    const prevBtn = carousel.querySelector('.prev-proc');
    const nextBtn = carousel.querySelector('.next-proc');
    if (!track || !items.length || !prevBtn || !nextBtn) return;

    let index = 0;
    let gap = 0;
    let itemWidth = 0;
    let itemsPerView = 1;

    function measure() {
        const cs = getComputedStyle(track);
        // pega o gap do flex (fallback para 'gap' se 'column-gap' não estiver disponível)
        const gapStr = cs.columnGap || cs.gap || '0px';
        gap = parseFloat(gapStr) || 0;

        itemWidth = items[0].getBoundingClientRect().width;
        const trackWidth = carousel.getBoundingClientRect().width;

        // quantos itens cabem na largura atual
        itemsPerView = Math.max(1, Math.round((trackWidth + gap) / (itemWidth + gap)));

        clampIndex();
        move();
    }

    function clampIndex() {
        const maxIndex = Math.max(0, items.length - itemsPerView);
        index = Math.min(Math.max(index, 0), maxIndex);
        updateButtons();
    }

    function move() {
        const x = index * (itemWidth + gap);
        track.style.transform = `translateX(-${x}px)`;
    }

    function updateButtons() {
        const maxIndex = Math.max(0, items.length - itemsPerView);
        prevBtn.disabled = index === 0;
        nextBtn.disabled = index === maxIndex;
        prevBtn.setAttribute('aria-disabled', prevBtn.disabled);
        nextBtn.setAttribute('aria-disabled', nextBtn.disabled);
    }

    nextBtn.addEventListener('click', (e) => {
        e.preventDefault();
        index++;
        clampIndex();
        move();
    });

    prevBtn.addEventListener('click', (e) => {
        e.preventDefault();
        index--;
        clampIndex();
        move();
    });

    window.addEventListener('resize', measure);

    // mede só depois que as imagens carregarem (evita width = 0)
    const imgs = track.querySelectorAll('img');
    let loaded = 0;
    if (imgs.length) {
        imgs.forEach((img) => {
        if (img.complete) {
            loaded++;
            if (loaded === imgs.length) measure();
        } else {
            img.addEventListener('load', () => {
            loaded++;
            if (loaded === imgs.length) measure();
            });
            img.addEventListener('error', () => {
            loaded++;
            if (loaded === imgs.length) measure();
            });
        }
        });
    } else {
        measure();
    }
    })();
    //Envio de mensagem
    document.getElementById('form-contato').addEventListener('submit', function(e){
        e.preventDefault();

        const nome = this.nome.value.trim();
        const email = this.email.value.trim();
        const telefone = this.telefone.value.trim();
        const mensagem = this.mensagem.value.trim();

        if(!nome || !email || !telefone || !mensagem){
            alert("Preencha todos os campos!");
            return;
        }

        const numeroWhatsApp = "5561995064949"; // Coloque seu número com código do país e DDD
        const texto = `Olá! Meu nome é ${nome}.%0AEmail: ${email}%0ATelefone: ${telefone}%0AMensagem: ${mensagem}`;
        const url = `https://wa.me/${numeroWhatsApp}?text=${texto}`;

        window.open(url, '_blank'); // Abre o WhatsApp em nova aba
        this.reset(); // Limpa o formulário
    });







});

