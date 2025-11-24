// Ejercicio de lógica de programación

let num1 = Number(prompt("Ingresa el 1er número:"));
let num2 = Number(prompt("Ingresa el 2ndo número:"));
let num3 = Number(prompt("Ingresa el 3er número:"));

console.log(num1,num2,num3);

// Momento de comparar los 3 numbers

if (num1 === num2 && num2 === num3) {
    console.log("Los tres números son iguales:", num1, num2, num3);
} else {

    // ENCONTRAR EL MAYOR
 
    if (num1 >= num2 && num1 >= num3) {
        mayor = num1;
    } else if (num2 >= num1 && num2 >= num3) {
        mayor = num2;
    } else {
        mayor = num3;
    }

    // ENCONTRAR EL MENOR
    if (num1 <= num2 && num1 <= num3) {
        menor = num1;
    } else if (num2 <= num1 && num2 <= num3) {
        menor = num2;
    } else {
        menor = num3;
    }

    // EL NÚMERO DEL MEDIO

    medio = num1 + num2 + num3 - mayor - menor;
   
    // IMPRESIÓN ORDENADA
 
    console.log("De mayor a menor:", mayor, medio, menor);
    console.log("De menor a mayor:", menor, medio, mayor);
}