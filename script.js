
// Menu 

const btnMobile = document.getElementById('btn-mobile');

    function toggleMenu(){
        const nav = document.getElementById('nav');
        nav.classList.toggle('active');
    }
    btnMobile.addEventListener('click', toggleMenu);
    
    // Animação de contagem de numero do 0 ao 100  

const contadores = document.querySelectorAll('.valor h1');

contadores.forEach((contador) => {
     
const valorFinal = Number = (contador.dataset.target);
const sufixo = contador.dataset.suffix || "";

let atual = 0 ;
const velocidade = 50;
const incremento= Math.ceil(valorFinal / 100);


const animacao = setInterval(()=>{
    atual += incremento;

    if(atual >= valorFinal ){
        atual = valorFinal;
        clearInterval(animacao);

    }
    contador.textContent =  atual + sufixo
}, velocidade);
});


// Botão  do WhatsApp transparente em js

const zap = document.querySelector('.zap');

window.addEventListener('scroll', () => {

   if (window.scrollY > 200){
      zap.style.opacity = '1';
   } else {
    zap.style.opacity = '0.8';
   }

});


const slider = document.querySelector('.slider');
const slides = document.querySelectorAll('.slide');

const btnNext = document.querySelector('.Next');
const btnPrev = document.querySelector('.Prev');

let indice = 0;

// Quantidade de cartões visíveis

function QuantidadeVisivel(){
    if (window.innerWidth <= 500){
        return 1;
    }

    if (window.innerWidth <= 768){
        return 2;
    }
    return 3;
}

// Movimentar carrosel 

function mostrarSlide(){
    const visiveis = QuantidadeVisivel();
    
    const limite = slides.length - visiveis;
    
    if (indice > limite) {
        indice = 0;

    }
    if (indice < 0) {
        indice = limite;
    }
     
    const largura = slides[0].getBoundingClientRect().width;
    const espaco = 20;

    slider.style.transform = `translateX(-${indice * (largura + espaco)}px)`;

}

// Próximo 

function proximoSlide() {

    indice++;

    mostrarSlide();
}

// Anterior 

function slideAnterior() {

    indice--;

    mostrarSlide();
}

// BOTÕES 

btnNext.addEventListener('click', proximoSlide);
btnPrev.addEventListener('click', slideAnterior);


// Automático 

setInterval(proximoSlide, 5000);
// Atualizar ao redimensionar 

window.addEventListener('resize', mostrarSlide);
  