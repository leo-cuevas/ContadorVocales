// Recibir un string.
// Recorrer cada carácter.
// Contar cuántas vocales hay (a, e, i, o, u).
// Retornar el total.
// Considerar mayúsculas y minúsculas.
// Restricción: usar for o while.


let palabraUsuario = prompt("Escribe una palabra: ");

function contarVocales(palabra) { //Función que recibe una palabra
  palabra = palabra.toLowerCase(); //Convertir a minúsculas

  let contador = 0; // Contador de vocales
  let vocales = ""; // String para guardar las vocales


  for (let i = 0; i < palabra.length; i++) {   //Recorremos la palabra

    let letra = palabra[i]; //Letra actual

    if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u") { //Verificar si es vocal
      contador++; //Si es vocal, sumamos 1
      vocales = vocales + letra; //Guardar la vocal
    }
  }

  return "Total: " + contador + "\nVocales: " + vocales; //Devolver los resultados en un solo texto
}


let resultado = contarVocales(palabraUsuario); //Guardar lo que devuelve la función

console.log(resultado);