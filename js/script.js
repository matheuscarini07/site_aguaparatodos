// Escreva o seu JavaScript aqui
let botaoProximo = document.querySelector('.proximo')
let botaoVoltar = document.querySelector('.voltar')
let listaImagens = document.querySelectorAll('.slider img')

let contador = 0

botaoProximo.onclick = function passarSlide(){
    document.querySelector('.ativo').classList.remove('ativo')

    if(contador <2){
        contador = contador + 1
    }
    else {
        contador = 0
    }

    listaImagens[contador].classList.add('ativo')
}

botaoVoltar.onclick = function voltarSlide(){
    document.querySelector('.ativo').classList.remove('ativo')

    if (contador > 0 ){
        contador = contador - 1
    }
    else {
        contador = 2
    }

    listaImagens[contador].classList.add('ativo')
}