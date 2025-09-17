const caixa = document.querySelector(".caixa");
let isDown = false;
let startX;
let scrollLeft;
let itens = document.querySelectorAll(".item");

caixa.addEventListener("mousedown", (e) => {
    isDown = true;
    startX = e.pageX -caixa.offsetLeft;
    scrollLeft = caixa.scrollLeft;
});

caixa.addEventListener("mouseleave", () => {
    isDown = false;
});

caixa.addEventListener("mouseup", () => {
  isDown = false; // soltar o clique para o arrasto
});

caixa.addEventListener("mousemove", (e) =>{
    if(!isDown) return;
    e.preventDefault();
    const x = e.pageX - caixa.offsetLeft;
    const walk = (x - startX) * 1;
    caixa.scrollLeft = scrollLeft -walk;
});

// caixa.addEventListener('scroll', () => {
//     let primeiro = caixa.firstElementChild;
//     let ultimo = caixa.lastElementChild;

//     if (caixa.scrollLeft + caixa.clientWidth >= caixa.scrollWidth) {
//         caixa.appendChild(primeiro);
//     }

  
// });
