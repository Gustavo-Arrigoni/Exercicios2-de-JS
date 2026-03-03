const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual é a temperatura atual?', (resposta1) => {

    let n1 = Number(resposta1);
    if (n1 >= 30) {
        console.log('Esta calor');
    } else if (n1 < 30 && n1 >= 15) {
        console.log('Esta agradável');
    } else {
        console.log('Esta frio');
    }

    r1.close();
});