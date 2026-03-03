const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual será seu pedido? 1 para pizza, 2 para hambúrguer, 3 para salada', (resposta) => {
    let n1 = Number(resposta);
    switch (n1) {
        case 1:
            console.log('Pizza');
            break;
        case 2:
            console.log('Hambúrguer');
            break;
        case 3:
            console.log('Salada');
            break;
        default:
            console.log('Número inválido, tente novamente');
    }
    r1.close();
});