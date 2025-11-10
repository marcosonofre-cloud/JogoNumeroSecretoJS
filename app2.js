function msgConsole(nome){
    console.log(`Olá ${nome}!`);
}
msgConsole('Marcos');

function msgConsole2(numero){
    let dobro = numero * 2;
    return dobro;
    //console.log(`O Dobro de: ${numero} é ${dobro}!`);
}
console.log(`Dobro: ${msgConsole2(50)}`);

function msgConsole3(numero1,numero2,numero3){
    let media = parseInt((numero1+numero2+numero3)/3);
    return media;
    //console.log(`A Média de ${numero1} , ${numero2} e ${numero3} é de: ${media}!`);
}
console.log(`Media: ${msgConsole3(50,30,20)}`);

function numeroMaior(num1,num2){
    if (num1 > num2){
        numMaior = num1;
    }
    else {
        numMaior = num2;
        }
return numMaior;
//console.log(numMaior);
}
console.log(`Maior: ${numeroMaior(5,10)}`);

function multiplicaPorEle(n1){
    let multiN1 = n1 * n1;
    return multiN1;
}
console.log(`Multiplica Por Ele: ${multiplicaPorEle(3)}`);


function calcularMedia(n1,n2,n3,n4){
    let media = (n1+n2+n3+n4)/4;
    return media >= 5 ? 'Aprovado' : 'Reprovado';
    //console.log(`Média: ${media}`);
}

console.log(`Média: ${calcularMedia(7,6,3,3)}`);