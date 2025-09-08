//while repete enquanto a condição for verdadeira
console.log("Contagem decrescente com while:");
let j = 5;
while (j>0) {
    console.log(j); //Imprime os números de 5 a 1
    j--; //Diminui o  valor de j
}


//do...while executa o bloco pelo menos uma vez, mesmo que a condição seja falsa 
console.log("Contagem com do...while:");
let k = 1;
do{
    console.log(k); //Imprime os números de 1 a 3
    k++; //Aumenta o valor de k
}while (k <= 3);