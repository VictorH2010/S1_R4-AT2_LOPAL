let altura = Number(prompt(`Insira a sua altura para ver se você pode entrar no brinquedo:`));

if (isNaN(altura)) {
    alert(`Você não inseriu um número`)
} else {
    if (altura >= 1.40) {
        alert(`Você pode entrar o brinquedo`)
    } else {
        alert(`Você não pode entrar o brinquedo`)
    }
}