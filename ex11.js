const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual mês do ano, em numero, deseja conferir?', (resposta) => {
    let n1 = Number(resposta);
    switch (n1) {
        case 1:
            console.log('É Janeiro, e a estação é verão');
            break;
        case 2:
            console.log('É Fevereiro, e a estação é verão');
            break;
        case 3:
            console.log('É Março, e a estação é verão, até o dia 20. Depois disso, começa o outono');
            break;
        case 4:
            console.log('É Abril, e a estação é outono');
            break;
        case 5:
            console.log('É Maio, e a estação é outono');
            break;
        case 6:
            console.log('É Junho, e a estação é primavera até o dia 20. Depois disso, começa o inverno');
            break;
        case 7:
            console.log('É Julho, e a estação é inverno');
            break;
        case 8:
            console.log('É Agosto, e a estação é inverno');
            break;
        case 9:
            console.log('É Setembro, e a estação é inverno até o dia 22. Depois disso, começa a primavera');
            break;
        case 10:
            console.log('É Outubro, e a estação é primavera');
            break; 
        case 11:
            console.log('É Novembro, e a estação é primavera');
            break;
        case 12:
            console.log('É Dezembro, e a estação é primavera até o dia 21. Depois disso, começa o verão');
            break;
    }
    r1.close();
});