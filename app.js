function sortear(){
    function pegaConteudo(id){
        return document.getElementById(id).value;
    }
    
    let quantidade = pegaConteudo("quantidade");
    let min = pegaConteudo("de");
    let max = pegaConteudo("ate");

    let listaNumeroAleatorio = [];
    let numero;

    while(listaNumeroAleatorio.length < quantidade){
        numero = gerarNumeroAleatorio(min,max);
        while(listaNumeroAleatorio.includes(numero)){
            numero = gerarNumeroAleatorio(min,max);
        }

        listaNumeroAleatorio.push(numero);
    }

    let resultado = document.getElementById("mensagem_usuario");
    resultado.textContent = `Os números sorteados são: ${listaNumeroAleatorio.sort()}`;

    ativaBotao();

    if(quantidade >= max - min){
        alert("Os valores disponibilizados não são compatíveis. Por favor, tente novamente.");
        limpaCampo("quantidade");
        limpaCampo("de");
        limpaCampo("ate");

        reiniciar();
    }

    limpaCampo("quantidade");
    limpaCampo("de");
    limpaCampo("ate");

}

function gerarNumeroAleatorio(min, max){
    return parseInt(Math.random() * (max - min) + min) + 1;
}

function limpaCampo(id){
    return document.getElementById(id).value = "";
}

function ativaBotao(){
    let botaoReiniciar = document.getElementById("btn-reiniciar");
    botaoReiniciar.classList.remove("container__botao-desabilitado");
    botaoReiniciar.classList.add("container__botao");
}

function desativaBotao(){
    let botaoReiniciar = document.getElementById("btn-reiniciar");
    botaoReiniciar.classList.remove("container__botao");
    botaoReiniciar.classList.add("container__botao-desabilitado");
}

function reiniciar(){
    document.getElementById("mensagem_usuario").textContent = "Números sorteados:  nenhum até agora";
    desativaBotao();
}