document.querySelector('.login-form').addEventListener('submit', function(e) {
    e.preventDefault();

    let email = "teste@gmail.com";
    
    let getEmailSenha = document.getElementById('email').value;
    let resultado = document.querySelector("#resultado");
    let mensagemHum = document.querySelector('h1');

    if (getEmailSenha == email) {
        let mensagemSenha = "E-mail enviado com sucesso!";
        document.getElementById('ocultaFormularioSenha').style.display = 'none';
        mensagemHum.innerHTML = "Retorne a página de Login!";
        resultado.innerHTML += mensagemSenha;
    } else {
        mensagemHum.innerHTML = "Email ou senha inválidos.";
    }
});