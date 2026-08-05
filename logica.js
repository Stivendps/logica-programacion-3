const prompt = require("prompt-sync")();

let num = parseInt(prompt("Digite el numero que quiere ver factorial: "));

if (num < 0) {
    console.log("error , no se peude usar un numero negativo.");
} else {
    let factorialnum = 1;
    for (let i = 1; i <= num; i++) {
        factorialnum *= i;
    }
    console.log(`El numero factorial del numero digitado es ${num} es ${factorialnum}.`);
}