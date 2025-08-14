// Seleciona a imagem do Portfólio
var modal = document.getElementById("myModal");
var modalImg = document.getElementById("modalImg");
var captionText = document.getElementById("caption");

// Seleciona todas as imagens com a classe "myImg"
var imgs = document.getElementsByClassName("myImg");

// Loop para adicionar evento de clique a cada imagem
for (let i = 0; i < imgs.length; i++) {
  imgs[i].onclick = function() {
    modal.style.display = "block";
    modalImg.src = this.src;
    captionText.innerHTML = this.alt;
  }
}

// Fecha a imagem aumentada no Portfólio//
var span = document.getElementsByClassName("close")[0];
span.onclick = function() {
  modal.style.display = "none";
}


// Animação ao rolar a página na parte de informações profissionais e formação
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Adiciona a classe para ativar animação
      entry.target.classList.add('visivel');
    } else {
      // Remove a classe quando sai da tela para poder reiniciar
      entry.target.classList.remove('visivel');
    }
  });
}, { threshold: 0.4 });

// Pega todos os elementos que terão a animação
document.querySelectorAll('.animar').forEach(el => observer.observe(el));



/*animação no nome incial*/
 /* ========== ANIMAÇÃO DO NOME (reinicia sempre) ========== */
 const TEXT = "Mariana Gama Santos";
 const textEl = document.getElementById("text");
 let timers = [];

 function clearTimers() {
   timers.forEach(clearTimeout);
   timers = [];
 }

 function typeOnce() {
   if (!textEl) return;
   clearTimers();
   textEl.textContent = "";
   for (let i = 0; i < TEXT.length; i++) {
     timers.push(setTimeout(() => {
       textEl.textContent += TEXT[i];
     }, 120 * i));
   }
 }

 // 1) Primeira carga e retorno do histórico
 document.addEventListener("DOMContentLoaded", typeOnce);
 window.addEventListener("pageshow", typeOnce);

 // 2) Quando a seção Apresentação voltar a ficar visível (scroll ou clique no menu)
 const typingContainer = document.querySelector(".typing-container");
 if (typingContainer && "IntersectionObserver" in window) {
   let wasVisible = false;
   const io = new IntersectionObserver((entries) => {
     entries.forEach(entry => {
       if (entry.isIntersecting && !wasVisible) {
         typeOnce();         // reinicia ao entrar na área
         wasVisible = true;  // evita ficar reiniciando enquanto permanece visível
       }
       if (!entry.isIntersecting) {
         wasVisible = false; // permite reiniciar quando sair e voltar
       }
     });
   }, { threshold: 0.6 });
   io.observe(typingContainer);
 }



var modal = document.getElementById("myModal");
var modalImg = document.getElementById("modalImg");
var captionText = document.getElementById("caption");
var imgs = document.getElementsByClassName("myImg");
var closeBtn = document.getElementsByClassName("close")[0];
var prevBtn = document.getElementsByClassName("prev")[0];
var nextBtn = document.getElementsByClassName("next")[0];

let currentIndex = 0;
let currentImages = [];

// Abrir modal com carrossel
for (let i = 0; i < imgs.length; i++) {
  imgs[i].onclick = function () {
    currentImages = JSON.parse(this.getAttribute("data-images") || `["${this.src}"]`);
    currentIndex = 0;
    showImage(currentIndex);
    modal.style.display = "block";
    captionText.innerHTML = this.alt;
  }
}

function showImage(index) {
  if (index < 0) index = currentImages.length - 1;
  if (index >= currentImages.length) index = 0;
  currentIndex = index;
  modalImg.src = currentImages[currentIndex];
}

// Botões navegação
prevBtn.onclick = function () {
  showImage(currentIndex - 1);
}

nextBtn.onclick = function () {
  showImage(currentIndex + 1);
}

// Fechar modal
closeBtn.onclick = function () {
  modal.style.display = "none";
}


/*botão flutuante*/
const botao = document.querySelector('.botao-menu');
const menu = document.querySelector('.menu-flutuante');

botao.addEventListener('click', () => {
  menu.classList.toggle('ativo');
});

// Transição suave entre páginas
document.querySelectorAll('.links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const url = link.getAttribute('href');
    document.body.classList.add('fade-out');
    setTimeout(() => {
      window.location.href = url;
    }, 300); // tempo da animação
  });
});