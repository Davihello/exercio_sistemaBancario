class ContaBancaria {
    constructor(saldoInicial,nome){
        this.nome = nome;
        // Usamos "_" antes do nome para indicar que é uma propriedade "privada"
        this._saldo = saldoInicial; 
    }
        // O GET permite ler o saldo como se fosse uma variável comum
    get saldo(){
        return `R$ ${this._saldo.toFixed(2)}`;
    }
        // O SET permite alterar o saldo com regras de segurança

    set saldo(valor){
        if(valor < 0 ){
        alert("Erro: O saldo não pode ser negativo!")
        }else{
            this._saldo = valor;
        }
    }

    depositar(quantidade){
        if (quantidade > 0){
            this._saldo += quantidade;
            alert(`Depositado : R$ ${quantidade}`)
        }
    }

    sacar(quantidade){
        if(quantidade <= this._saldo){
            this._saldo -= quantidade;
           
        }else{
            alert("Saldo Insuficiente!");
        }

    }


}

// 1. Instanciamos a conta (usando a classe que criamos antes)
const minhaConta = new ContaBancaria(500,"David");

function iniciarSistema() {
    let continuar = true;

    while (continuar) {
        const acao = prompt("Escolha:\n1-Saldo\n2-Depositar\n3-Sacar\n4-Sair");

        switch (acao) {
            case "1":
                alert(minhaConta.saldo);
                break;
            case "2":
                let dep = Number(prompt("Valor do depósito:"));
                minhaConta.depositar(dep);
                break;
            case "3":
                let saq = Number(prompt("Valor do saque:"));
                minhaConta.sacar(saq);
                break;
            case "4":
                alert("Obrigado por usar nosso banco!");
                continuar = false; // Isso para o loop
                break;
            default:
                alert("Opção inválida");
        }
    }
}

// Inicia o loop
iniciarSistema();


