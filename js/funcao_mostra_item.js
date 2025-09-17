const mostrarItem = document.getElementById("mostrar__item");
const itens = document.querySelectorAll(".item");
let textos = {} // Vai receber os dados do JSON

// Lista de palavras ou trechos a destacar
const destaques = [
    "HTML",
    "CSS",
    "JavaScript",
    "DOM",
    "C",
    "STL",
    "C++"
];

// Função que aplica os destaques
function aplicarDestaques(texto) {
    let resultado = texto;
    destaques.forEach(palavra => {
        // Cria regex global e case-sensitive
        const regex = new RegExp(palavra, "g");
        resultado = resultado.replace(regex, `<span class="destaque">${palavra}</span>`);
    });
    return resultado;
}

// Carregar o JSON
fetch("cursos.json")
.then(response => response.json())
.then(data => {
    textos = data;

    // Quando clicar em um curso
    itens.forEach(curso => {
        curso.addEventListener("click", (event) =>{
            event.stopPropagation(); // impede que o clique “suba” pro document
            itens.forEach(curso => curso.classList.remove("selecionado"));
            curso.classList.add("selecionado");

            const chave = curso.querySelector("h2").textContent.trim();
            // Limpa o conteúdo anterior
            mostrarItem.innerHTML ="";

            if (textos[chave]) {
                //cria o H2
                const titulo =document.createElement("h2");
                titulo.classList.add("sub__Titulo__curso");
                titulo.textContent = textos[chave].titulo;
                mostrarItem.appendChild(titulo);

                // Cria descrição
                const descricao = document.createElement("p");
                descricao.classList.add("conteudo__Lista__carrocel");
                descricao.textContent = textos[chave].descricao;
                mostrarItem.appendChild(descricao);
            
                // Conteúdo principal
                if (textos[chave].conteudo) {
                    const paragrafo = document.createElement("p");
                    paragrafo.classList.add("paragrafo__Lista__carrocel");
                    paragrafo.textContent = textos[chave].conteudo.join("\n\n");
                    mostrarItem.appendChild(paragrafo);
                }

                // Cursos e conteúdos complementares
                ["Cursos complementares", "Conteúdos complementares"].forEach(sec => {
                    if(textos[chave][sec]) {
                        const lista = document.createElement("ul");
                        lista.classList.add("lista__carrocel");
                        textos[chave][sec].forEach(conteudo => {
                            const li = document.createElement("li");
                            li.classList.add("li__lista__carrocel");
                            li.textContent = conteudo;
                            lista.appendChild(li);
                        });
                        mostrarItem.appendChild(lista);
                    }
                });

            } else {
                mostrarItem.textContent = "Conteúdo em breve...";
            }

            mostrarItem.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });
        });
    });

    document.addEventListener("click", function(event){
        if(!mostrarItem.contains(event.target) && !event.target.classList.contains("item")){
            mostrarItem.innerHTML = "";
            itens.forEach(curso => curso.classList.remove("selecionado"));
        }
    });
})
.catch(error => console.error("Erro ao carregar o JSON:", error));



