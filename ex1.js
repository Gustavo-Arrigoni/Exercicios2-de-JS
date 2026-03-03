const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual o saldo da conta bancária?', (resposta) => {
   
        let n1 = Number(resposta);
        if (n1 >= 0) {
            console.log('O saldo da conta bancária é positivo');
        } else if (n1 < 0) {
            console.log('O saldo da conta bancária é negativo');
        }
        r1.close();
});