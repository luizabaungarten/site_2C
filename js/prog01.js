let resposta = document.getElementById('resposta')

function principal(){
    let num1 = Number(document.getElementById('num1').value)
    let num1 = Number(document.getElementById('num2').value)

    let resultado = num1 + num 2

    resposta.innerHTML = ''
    resposta.innerHTML += `A soma dos dois números é: ${resultado.toFixed(1)}`
    resposta.style.fontSize = '2rem'
}