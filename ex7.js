const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual o 1° numero a ser verificado?', (resposta1) => {
    r1.question('Qual o 2° numero a ser verificado?', (resposta2) => {
   
        let n1 = Number(resposta1);
        let n2 = Number(resposta2);
        
        if (n1 > n2) {
            console.log('O primeiro numero é maior que o segundo');
        } else if (n1 < n2) {
            console.log('O segundo numero é maior que o primeiro');
        }else if (n1 == n2) {
            console.log('Os numeros são iguais');
        }
        r1.close();
    });
});