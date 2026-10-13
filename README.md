[readme_do_sistema_bancario_em_javascript.md](https://github.com/user-attachments/files/33408818/readme_do_sistema_bancario_em_javascript.md)
# 🏦 Sistema Bancário Simples - JavaScript (POO)

Este projeto é uma aplicação interativa desenvolvida em **JavaScript ES6+** com o objetivo de praticar os conceitos fundamentais da **Programação Orientada a Objetos (POO)** e a manipulação de entradas do usuário através de um menu iterativo no navegador.

## 🎯 Conceitos Aplicados

* **Classes e Instanciação:** Criação da classe `ContaBancaria` utilizada como molde para gerar instâncias de contas de usuários (ex: `minhaConta`).
* **Encapsulamento (Convenção `_`):** Utilização do prefixo `_` na propriedade `_saldo` para indicar que se trata de uma variável de uso interno e restrito.
* **Getters e Setters (`get` / `set`):**
  * `get saldo`: Formata e exibe o saldo de forma amigável no padrão monetário brasileiro (`R$ X.XX`).
  * `set saldo`: Aplica validações de segurança para impedir a atribuição de saldos negativos.
* **Métodos da Classe:**
  * `depositar(quantidade)`: Adiciona fundos ao saldo apenas se a quantidade for maior que zero.
  * `sacar(quantidade)`: Deduz valores do saldo com validação prévia de saldo suficiente.
* **Estrutura de Controle Iterativa:** Utilização de laço `while` combinado com `switch/case` e janelas interativas (`prompt`/`alert`) para navegação em tempo real pelo sistema.

## 🛠️ Funcionalidades

- [x] Consultar saldo atualizado e formatado.
- [x] Realizar depósitos com validação de valor.
- [x] Realizar saques com validação de saldo insuficiente.
- [x] Interface de menu interativo no navegador via `prompt`.

## 💻 Exemplo de Uso (Código)

```javascript
// Instanciando uma nova conta com saldo inicial de R$ 500,00
const minhaConta = new ContaBancaria(500, "David");

// Exibindo o saldo através do método GET
console.log(minhaConta.saldo); // "R$ 500.00"

// Realizando operações
minhaConta.depositar(200); // Saldo passa a ser R$ 700,00
minhaConta.sacar(100);     // Saldo passa a ser R$ 600,00
```

## 🚀 Como Executar

1. Baixe ou clone este repositório.
2. Crie um arquivo `index.html` simples e vincule o arquivo `.js`:
   ```html
   <!DOCTYPE html>
   <html lang="pt-BR">
   <head>
       <meta charset="UTF-8">
       <title>Sistema Bancário POO</title>
   </head>
   <body>
       <script src="script.js"></script>
   </body>
   </html>
   ```
3. Abra o arquivo `index.html` em qualquer navegador (Chrome, Edge, Firefox).
4. O menu interativo do sistema bancário iniciará automaticamente na tela.

---
Desenvolvido para fins de estudo e consolidação de conceitos de POO em JS.
