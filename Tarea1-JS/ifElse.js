// 1. Declarar un número y verificar si es positivo, negativo o cero usando if/else.
let numero = -5;

if (numero > 0) {
  console.log('El número es positivo');
} else if (numero < 0) {
  console.log('El número es negativo');
} else {
  console.log('El número es cero');
}


// 2. Declarar una variable y verificar si su valor está entre 1 y 100.
let valor = 55;

if (valor >= 1 && valor <= 100) {
  console.log('El valor está entre 1 y 100');
} else {
  console.log('El valor está fuera del rango');
}


// 3. Declarar una variable que represente una edad. Evaluar si corresponde a:
// niño (0-12), adolescente (13-17), adulto (18-64) o adulto mayor (65+).
let edad = 20;

if (edad >= 0 && edad <= 12) {
  console.log('Niño');
} else if (edad >= 13 && edad <= 17) {
  console.log('Adolescente');
} else if (edad >= 18 && edad <= 64) {
  console.log('Adulto');
} else if (edad >= 65) {
  console.log('Adulto mayor');
} else {
  console.log('Edad no válida');
}



// 4. Declarar un número y verificar si es divisible entre 3.
let numero2 = 15;

if (numero2 % 3 === 0) {
  console.log('El número es divisible entre 3');
} else {
  console.log('El número NO es divisible entre 3');
}



// 5. Declarar tres variables a, b y c, y mostrar cuál tiene el valor más alto.
let a = 12;
let b = 25;
let c = 8;

if (a > b && a > c) {
  console.log('a es el mayor');
} else if (b > a && b > c) {
  console.log('b es el mayor');
} else {
  console.log('c es el mayor');
}



// 6. Declarar una variable contrasena y verificar si tiene al menos 8 caracteres.
let contrasena = 'miClave123';

if (contrasena.length >= 8) {
  console.log('La contraseña es válida');
} else {
  console.log('La contraseña es demasiado corta');
}



// 7. Declarar una nota del 1 al 100 y determinar si es una A, B, C, D o F.
let nota = 72;

if (nota >= 90) {
  console.log('A');
} else if (nota >= 80) {
  console.log('B');
} else if (nota >= 70) {
  console.log('C');
} else if (nota >= 60) {
  console.log('D');
} else {
  console.log('F');
}



// 8. Declarar una edad y verificar si la persona puede ingresar a una página (mayor o igual a 18).
let edadUsuario = 17;

if (edadUsuario >= 18) {
  console.log('Puede ingresar');
} else {
  console.log('No puede ingresar');
}



// 9. Declarar dos variables: tieneLicencia y edad. Verificar si la persona puede conducir.
let tieneLicencia = true;
let edadPersona = 20;

if (tieneLicencia && edadPersona >= 18) {
  console.log('Puede conducir');
} else {
  console.log('No puede conducir');
}



// 10. Declarar dos variables “x” y “y”, y mostrar si son estrictamente iguales (===) o solamente iguales en valor (==).
let x = '10';
let y = 10;

if (x === y) {
  console.log('x y y son estrictamente iguales');
} else if (x == y) {
  console.log('x y y son iguales solo en valor');
} else {
  console.log('x y y no son iguales');
}
