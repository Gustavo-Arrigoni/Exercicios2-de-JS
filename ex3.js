const readline = require('readline');

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
r1.question('Qual dia da semana é em numeros?', (resposta) => {
    let n1 = Number(resposta);
    if (n1 === 1){
        console.log ("É domingo");
    }
    else if (n1 === 2){
    console.log('É segunda-feira');
    }  
    else if (n1 === 3){
    console.log('É terça-feira'); 
    }
    else if (n1 === 4){
    console.log('É quarta-feira'); 
    }
    else if (n1 === 5){
    console.log('É quinta-feira'); 
    }
    else if (n1 === 6){
    console.log('É sexta-feira'); 
    }
    else if (n1 === 7){
    console.log('É sábado'); 
    }
    r1.close();
});