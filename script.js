let senha = prompt(`Insira sua senha:`);
let confirmacaoDeSenha = prompt(`Insira sua senha novamente:`);

// senha serve para que o usuário digite a sua palavra chave
// confirmacaoDeSenha serve para confirmar se o que foi digitado é a a mesma coisa que a palavra chave

if (senha==confirmacaoDeSenha) {
    alert(`Acesso permitido`);
} else {
    alert(`Senha incorreta`);
}