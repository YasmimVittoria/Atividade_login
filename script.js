
// Pegando o formulário
const formulario = document.getElementById("loginForm");

// Pegando os campos
const email = document.getElementById("email");
const senha = document.getElementById("senha");

// Pegando o local da mensagem
const mensagem = document.getElementById("mensagem");


// Quando o usuário clicar em "Entrar"
formulario.addEventListener("submit", function(event) {

    // Impede a página de atualizar
    event.preventDefault();

    // Pegando os valores digitados
    const emailDigitado = email.value;
    const senhaDigitada = senha.value;


    // Verificando se a senha possui 6 caracteres
    if (senhaDigitada.length !== 6) {

        mensagem.textContent = "A senha deve ter exatamente 6 caracteres.";

        mensagem.style.color = "red";

        return;
    }


    // Verificando se o e-mail foi preenchido
    if (emailDigitado === "") {

        mensagem.textContent = "Digite seu e-mail.";

        mensagem.style.color = "red";

        return;
    }


    // Se estiver tudo correto
    mensagem.textContent = "Login realizado com sucesso!";

    mensagem.style.color = "green";

});