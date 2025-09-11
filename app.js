function sortear(){
    function pegaConteudo(id){
        return document.getElementById(id).value;
    }
    
    let quantidade = pegaConteudo("quantidade");
    let min = pegaConteudo("de");
    let max = pegaConteudo("ate");

}

function gerarNumeroAleatorio(min, max){
    return Math.random() * (max - min) + min;
}

function reiniciar(){

}