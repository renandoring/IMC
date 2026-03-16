function calculoIMC(){

    let getAltura = document.getElementById('altura').value;
    let getPeso = document.getElementById('peso').value;

    if(Number(getAltura) == '' || Number(getPeso == '')){
        alert("Por favor digite um valor válido!");
    }

    let calculoAltura = getAltura * 2;
    let calculoFinalIMC = getPeso / calculoAltura;
    let resultado = document.querySelector('p');
    resultado.innerHTML = "Seu IMC é: " + calculoFinalIMC.toFixed(2);
}

