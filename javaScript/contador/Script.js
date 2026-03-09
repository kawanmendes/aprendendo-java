let numero = 0

function atualizarContador() {
    const elemento = document.getElementById("contador")
    elemento.innerHTML = numero
    
    // Efeito visual ao mudar o número
    elemento.style.transform = "scale(1.2)"
    setTimeout(() => {
        elemento.style.transform = "scale(1)"
    }, 200)
    
    // Muda cor baseado no valor
    if (numero > 0) {
        elemento.style.color = "#38ef7d"
    } else if (numero < 0) {
        elemento.style.color = "#f45c43"
    } else {
        elemento.style.color = "white"
    }
}

function aumentar() {
    numero++
    atualizarContador()
}

function diminuir() {
    numero--
    atualizarContador()
}

function zerar() {
    numero = 0
    atualizarContador()
}