let valorCarro = Number(prompt("Digite o valor do carro:"));
let formaPagamento = prompt("Escolha: 1-PIX, 2-Cartão, 3-Financiamento");

let valorFinal;

if (formaPagamento === "1") {
    valorFinal = valorCarro - (valorCarro * 0.15);
    alert("Total à vista: R$ " + valorFinal.toFixed(2));
} else if (formaPagamento === "2") {
    valorFinal = valorCarro + (valorCarro * 0.05);
    let parcelas = Number(prompt("Quantas parcelas (até 24)?"));
    alert("Total: R$ " + valorFinal.toFixed(2) + " em " + parcelas + "x de R$ " + (valorFinal / parcelas).toFixed(2));
} else if (formaPagamento === "3") {
    valorFinal = valorCarro + (valorCarro * 0.20);
    let parcelas = Number(prompt("Quantas parcelas (até 48)?"));
    alert("Total: R$ " + valorFinal.toFixed(2) + " em " + parcelas + "x de R$ " + (valorFinal / parcelas).toFixed(2));
}