window.onload = function() {
    let lista = document.getElementById("lista");
    lista.innerHTML = localStorage.getItem("lista") || "";
    atualizarEventos();
}

function adicionar() {
    let tarefa = document.getElementById("tarefa").value;

    if (tarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    let lista = document.getElementById("lista");

    let novaTarefa = document.createElement("li");
    novaTarefa.innerText = tarefa;

    novaTarefa.addEventListener("click", function() {
        novaTarefa.classList.toggle("feito");
        salvar();
    });

    let botao = document.createElement("button");
    botao.innerText = "X";

    botao.addEventListener("click", function(event) {
        event.stopPropagation();
        novaTarefa.remove();
        salvar();
    });

    novaTarefa.appendChild(botao);
    lista.appendChild(novaTarefa);

    document.getElementById("tarefa").value = "";

    salvar();
}

function salvar() {
    let lista = document.getElementById("lista");
    localStorage.setItem("lista", lista.innerHTML);
}

function atualizarEventos() {
    let itens = document.querySelectorAll("li");

    itens.forEach(function(item) {

        item.addEventListener("click", function() {
            item.classList.toggle("feito");
            salvar();
        });

        let botao = item.querySelector("button");

        if (botao !== null) {
            botao.addEventListener("click", function(event) {
                event.stopPropagation();
                item.remove();
                salvar();
            });
        }
    });
}