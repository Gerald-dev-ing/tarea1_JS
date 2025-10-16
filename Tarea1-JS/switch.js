// 1. Declarar un número entre 1 y 12, y mostrar el nombre del mes correspondiente.
let mes = 4;

switch (mes) {
  case 1:
    console.log('Enero');
    break;
  case 2:
    console.log('Febrero');
    break;
  case 3:
    console.log('Marzo');
    break;
  case 4:
    console.log('Abril');
    break;
  case 5:
    console.log('Mayo');
    break;
  case 6:
    console.log('Junio');
    break;
  case 7:
    console.log('Julio');
    break;
  case 8:
    console.log('Agosto');
    break;
  case 9:
    console.log('Septiembre');
    break;
  case 10:
    console.log('Octubre');
    break;
  case 11:
    console.log('Noviembre');
    break;
  case 12:
    console.log('Diciembre');
    break;
  default:
    console.log('Número no válido');
}



// 2. Menú de restaurante
let opcion = 2;

switch (opcion) {
  case 1:
    console.log('Has elegido Pizza 🍕');
    break;
  case 2:
    console.log('Has elegido Hamburguesa 🍔');
    break;
  case 3:
    console.log('Has elegido Ensalada 🥗');
    break;
  default:
    console.log('Opción no válida');
}



// 3. Día laboral o fin de semana
let dia = 6;

switch (dia) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log('Día laboral');
    break;
  case 6:
  case 7:
    console.log('Fin de semana');
    break;
  default:
    console.log('Número no válido');
}



// 4. Tipo de usuario
let tipoUsuario = 'editor';

switch (tipoUsuario) {
  case 'admin':
    console.log('Bienvenido administrador');
    break;
  case 'editor':
    console.log('Hola editor');
    break;
  case 'invitado':
    console.log('Bienvenido invitado');
    break;
  default:
    console.log('Tipo de usuario no reconocido');
}



// 5. Verificar si es 10, 20, 30 o diferente
let numero = 25;

switch (numero) {
  case 10:
    console.log('El número es 10');
    break;
  case 20:
    console.log('El número es 20');
    break;
  case 30:
    console.log('El número es 30');
    break;
  default:
    console.log('Número diferente');
}



// 6. Sistema de categorías
let categoria = 'calzado';

switch (categoria) {
  case 'ropa':
    console.log('Categoría: Ropa');
    break;
  case 'calzado':
    console.log('Categoría: Calzado');
    break;
  case 'electrónica':
    console.log('Categoría: Electrónica');
    break;
  default:
    console.log('Categoría no válida');
}



// 7. Verificar si es vocal o consonante
let letra = 'e';

switch (letra.toLowerCase()) {
  case 'a':
  case 'e':
  case 'i':
  case 'o':
  case 'u':
    console.log('Es una vocal');
    break;
  default:
    console.log('Es una consonante');
}



// 8. Mostrar nombre de continente
let continente = 3;

switch (continente) {
  case 1:
    console.log('América');
    break;
  case 2:
    console.log('Europa');
    break;
  case 3:
    console.log('Asia');
    break;
  case 4:
    console.log('África');
    break;
  case 5:
    console.log('Oceanía');
    break;
  default:
    console.log('Número inválido');
}


// 9. Simular semáforo
let color = 'verde';

switch (color.toLowerCase()) {
  case 'rojo':
    console.log('Detente');
    break;
  case 'amarillo':
    console.log('Precaución');
    break;
  case 'verde':
    console.log('Sigue adelante');
    break;
  default:
    console.log('Color no reconocido');
}



// 10. App de clima
let clima = 'nublado';

switch (clima.toLowerCase()) {
  case 'soleado':
    console.log('Usa gafas de sol');
    break;
  case 'lluvioso':
    console.log('Lleva paraguas');
    break;
  case 'nublado':
    console.log('Puede que haga frio, lleva una chaqueta');
    break;
  default:
    console.log('Tipo de clima desconocido');
}
