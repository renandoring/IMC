document.querySelector('.login-form').addEventListener('submit', function (e) {
    e.preventDefault();

    let email = "teste@gmail.com";
    let senha = 123;

    //Pegando valor dos campos para validação
    let getEmail = document.getElementById('email').value;
    let getSenha = document.getElementById('senha').value;
    let resultado = document.querySelector("#resultado");

    //Validando campos em branco
    if(getEmail == '' || getSenha == ''){
        console.log("Digite seu email ou senha");
        return;
    }

    let mensagem = ''
    let trocaMensagem = document.querySelector('h1');

    //Validando email e senha
    if(getEmail == email && getSenha == senha){
        mensagem = "Redirecionando para o sistema ..."
        ocultandoTags();
        setandoTempo();
        trocaMensagem.innerHTML = "Seja Bem vindo!";
        resultado.innerHTML += mensagem; 
        console.log("Login realizado com sucesso!");
    } else {
        alert("Email ou senha inválido!");
    }
});

function trocaMensagem() {
    exibirNaTela('h1', 'TESTE');
}

function setandoTempo() {
    setTimeout(function (){
        window.location.href = "calculoIMC.html";
    }, 1000);
};

function ocultandoTags(){
    document.querySelector('#ocultaFormulario').style.display = 'none';
}
