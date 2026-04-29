/////////////////////////////////
////// ACRIVIDAD DE VOCALES /////
/////////////////////////////////+

/*let palabra = prompt("Ingresa una palabra: ");
let minuscula = palabra.toLowerCase();
let tvocales = 0;

//operador lógico OR (||) 
for (let i = 0; i < minuscula.length; i++) {
    if (minuscula[i] == "a" || minuscula[i] == "e" || minuscula[i] == "i" || minuscula[i] == "o" || minuscula[i] == "u") {
        tvocales++;
    }
}
console.log(`La palabra ${palabra} tiene ${tvocales} vocales.`);
*/


/////////////////////////////////////////////////////////////////////////////////////
/////// VOCALES /////
let frase = "paralelogramo";
let vocales = ["a", "e", "i", "o", "u"];
let contadorvocales = 0;

function contarVocales(palabra) {
    frase = palabra.toLowerCase();

    for (let i = 0; i < frase.length; i++) {
        for (let v = 0; v < vocales.length; v++) {
            if (frase[i] === vocales[v]) {
                contadorvocales++;
            }//if
        }//for anidado
    }// for

    return contadorvocales;
}//contarVocales


console.log(`Palabra ${frase}`);
console.log(`Total de vocales en la palabra ${contarVocales(frase)} `);