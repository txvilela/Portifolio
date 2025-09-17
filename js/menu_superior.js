const botoes = {
    btServicos: document.querySelector(".secao__Servicos"),
    btCurcos: document.querySelector(".secao__Cursos"),
    btMim: document.querySelector(".secao__Sobre__mim"),
    btProjetos: document.querySelector(".projetos"),
};

function ativar (secao) {
    Object.values(botoes).forEach(div => div.classList.remove("ativo"));

    botoes[secao].classList.add("ativo");
}

Object.keys(botoes).forEach(id => {
    document.getElementById(id).addEventListener("click", () => {
            ativar(id);

            document.querySelectorAll(".itens__paginas").forEach(el => {
            el.classList.remove("selecionado")
        });

        document.getElementById(id).classList.add("selecionado");
    });

});



// const botoes = {
//     btServicos: document.querySelector(".secao__Servicos"),
//     btCurcos: document.querySelector(".secao__Cursos"),
//     btMim: document.querySelector(".secao__Sobre__mim"),
// };

// function ativar(secao) {
//     // tira 'ativo' de todas as seções
//     Object.values(botoes).forEach(div => div.classList.remove("ativo"));

//     // adiciona 'ativo' na seção escolhida
//     botoes[secao].classList.add("ativo");
// }

// // adiciona evento de clique em cada botão
// Object.keys(botoes).forEach(id => {
//     document.getElementById(id).addEventListener("click", () => ativar(id));
// });

