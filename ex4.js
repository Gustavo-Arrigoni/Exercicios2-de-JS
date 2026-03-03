const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual dia da semana é em numeros?', (resposta) => {
    let n1 = Number(resposta);
    if (n1 === 1){
        console.log ("É domingo, e um dia de final de semana");
    }
    else if (n1 === 2){
    console.log('É segunda-feira, e um dia de semana');
    }  
    else if (n1 === 3){
    console.log('É terça-feira, e um dia de semana'); 
    }
    else if (n1 === 4){
    console.log('É quarta-feira, e um dia de semana'); 
    }
    else if (n1 === 5){
    console.log('É quinta-feira, e um dia de semana'); 
    }
    else if (n1 === 6){
    console.log('É sexta-feira, e um dia de semana'); 
    }
    else if (n1 === 7){
    console.log('É sábado, e um dia de final de semana'); 
    }
    r1.close();
});