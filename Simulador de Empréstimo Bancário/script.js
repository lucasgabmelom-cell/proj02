let salario = Number(prompt("Qual seu salário?"));
let valorParcela = Number(prompt("Qual valor da parcela deseja pagar?"));

let limiteSalarial = salario * 0.30;

if (valorParcela > limiteSalarial) {
    alert("Empréstimo Negado: Parcela muito alta");
} else {
    alert("Empréstimo Pré-aprovado");
}