let numero = Number(prompt("Insira um Número:"));

if (isNaN(numero)) {
    alert("Você não digitou um número");
}
else {
    if (numero % 2 == 0) {
    alert(`Esse número é par`);
} else {
    alert(`Esse número é impar`);
}
    
}