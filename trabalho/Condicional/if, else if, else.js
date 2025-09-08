function avaliarNota(nota) {
    //Verifica se a nota é maior ou igual a 9
    if (nota >=9) {
        console.log("Excelente");
        //Verifica se a nota está entre 7 e 8.9
    }else if (nota >=7) {
        console.log("Bom");
        //Verifica se a nota está entre 5 e 6.9
    }else if (nota >=5) {
        console.log("Regular");
        //Se a nota for menor que 5
    }else{
        console.log("Reprovado");
    }
}
//Coloca uma condição entre os parenteses e eles executam isso
