let numero = Number(prompt("Insira um Número:"));

// Number que a variá vel seja lida como número  

if (isNaN(numero)) { //inNan declara verdadeiro se não for um número
    alert("Você não digitou um número");
}
else {
    if (numero % 2 == 0) {
    alert(`Esse número é par`);
} else {
    alert(`Esse número é impar`);
}
    
}