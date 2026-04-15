let valCompra = Number(prompt(`Insira o valor da sua compra:`));
let cashback = valCompra * 0.02;
let valFinalDesc = valCompra * 0.98;
let desconto = valCompra * 0.02;

if (isNaN(valCompra)) {
    alert(`Você não digitou um número!`)
}
else {
    if (valCompra >= 150) {
        alert(`Você obteve um desconto de 2% ${desconto.toFixed(2)}R$`);
        alert(`O valor final da sua compra é ${valFinalDesc.toFixed(2)}`);
    }
    else {
        alert(`o valor final da sua compra é ${valCompra.toFixed(2)}R$`);
        alert(`Você obteve um cashback de 2% ${desconto.toFixed(2)}R$`);
    }
}