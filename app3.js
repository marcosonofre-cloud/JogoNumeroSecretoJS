//let peso1 = prompt('Digite seu peso: ');
//let altura1 = prompt('Digite sua altura: ');

function calcularImc(peso,altura){
    imc = parseInt(peso/(altura*altura));
    alert(`Seu IMC é: ${imc}`);
}

//calcularImc(peso1,altura1);

function fatorial(n){
    cont = n;
    console.log(cont);
    console.log(n);
    while (cont != 1){
        cont = cont -1;
        console.log(cont);
        n = n * cont;
        console.log(n);
    }
//return n;
}
//fatorial(5);

function dolarMoeda(real){
    conversao = 4.80;
    dolar = parseInt(real / conversao);
    console.log(dolar);
}
//dolarMoeda(6100);

function medidaRetangulo(comprimento, largura){
    area = comprimento * largura;
    perimetro = ((2 * comprimento) + (2 * largura));
    console.log(`Área do Retangulo é: ${area}`);
    console.log(`Perímetro do retangulo é: ${perimetro} `);
}
//medidaRetangulo(5,3);

function medidaCirculo(raio){
    perimetro=2*3.14*raio;
    console.log(perimetro);
}
medidaCirculo(35);

function tabuada(numero){
    cont=1;
    while (cont <=10) {
        result = numero * cont;
        console.log(result);
        cont++;
    }
}

tabuada(3);