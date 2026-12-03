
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


