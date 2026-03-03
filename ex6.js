const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual o numero a ser verificado?', (resposta) => {
   
        let n1 = Number(resposta);
        if (n1 > 0) {
            console.log('O numero é positivo');
        } else if (n1 < 0) {
            console.log('O numero é negativo');
        }else if (n1 == 0) {
            console.log('O numero é neutro ou igual a 0');
        }
        r1.close();
});