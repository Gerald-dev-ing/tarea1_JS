// Variables

// 1. Declarar una constante que contenga tu color favorito e imprímelo.

const colorFavorito = "Azul";
console.log("Mi color favorito es:", colorFavorito);

// 2. Declarar una variable que contenga un número decimal, representar el promedio de
// notas de un estudiante 3. Crear una variable que contenga un booleano indicando si el estudiante aprobó o no
// (ej: true).

let promedioNotas = 80.5;
console.log("El promedio de notas del estudiante es:", promedioNotas);
let aproboEstudiante = true;
console.log("¿El estudiante aprobó?", aproboEstudiante);

// 4. Declarar una constante con el año actual y otra con tu año de nacimiento. Calcule su
// edad.

const annoActual = 2025
const annoNacimiento = 2001; console.log("Actualmente tengo", annoActual-annoNacimiento, "años");

// 5. Declarar una variable que contenga un array con los nombres de sus 3 comidas
// favoritas. Imprimirlo.

let comidasFavoritas = ["Pizza", "Pollo", "Helado"];
console.log("Mis comidas favoritas son:", comidasFavoritas);

// 6. Usar typeof para mostrar el tipo de una variable que tenga el valor null.
let valorNulo = null;
console.log("El tipo de la variable valorNulo es:", typeof valorNulo);

// 7. Declarar una variable con tu lugar de nacimiento y usa console.log() para escribir un
// mensaje tipo: Nací en [lugar].

let lugarNacimiento = "Cartago, Costa Rica";
console.log("Nací en", lugarNacimiento);


// 8. Crear una cadena de texto usando backticks que muestre un resumen con nombre,
// edad y país.
let nombre = "Gerald";
let edad = 23;
let pais = "Costa Rica";    
let resumen = `Me llamo ${nombre}, tengo ${edad} años y soy de ${pais}.`;
console.log(resumen);

// 9. Usar parseFloat para convertir un string "3.1416" a número decimal y mostrar el
// resultado.
let numeroString = "3.1416";
let numeroDecimal = parseFloat(numeroString);
console.log("El número decimal es:", numeroDecimal);


// 10. Declarar dos variables a = 4, b = "6". Suma ambos valores sin parsear b y luego con
// parseo.

let a = 4;
let b = "6";
let sumaSinParsear = a + b;
console.log("Suma sin parsear b:", sumaSinParsear);
let sumaConParseo = a + parseInt(b);
console.log("Suma con parseo de b:", sumaConParseo);





