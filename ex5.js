const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é a idade a ser verificada?', (resposta) => {
   
        let n1 = Number(resposta);
        if (n1 >= 18) {
            console.log('A pessoa é maior de idade');
        } else {
            console.log('A pessoa é menor de idade');
        }
        r1.close();
});