const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual o 1° numero?', (resposta1) => {
    r1.question('Qual o 2° numero?', (resposta2) => {
        r1.question('Qual o tipo de operação? 1 para soma, 2 para subtração, 3 para multiplicação, 4 para divisão', (resposta3) => {
        
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);
        let operacao = Number(resposta3);
        if (operacao == 1) {
            console.log("Resultado da soma: " + (n1 + n2));
        } else if (operacao == 2) {
            console.log("Resultado da subtração: " + (n1 - n2));
        } else if (operacao == 3) {
            console.log("Resultado da multiplicação: " + (n1 * n2));
        } else if (operacao == 4) {
                console.log("Resultado da divisão: " + (n1 / n2));
            }
            r1.close();
        });
    });    
});