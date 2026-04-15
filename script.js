let altura = Number(prompt(`Insira a sua altura para ver se você pode entrar no brinquedo:`));
//altura é equivalente a altura do usuário

if (isNaN(altura)) {
    alert(`Você não inseriu um número`)
} else {
    if (altura >= 1.40) {//serve para verificar a altura do usuário e se será capaz de entrar no brinquedo
        alert(`Você pode entrar o brinquedo`)
    } else {
        alert(`Você não pode entrar o brinquedo`)
    }
}
