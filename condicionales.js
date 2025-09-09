// Ejercicio 1: Número positivo o negativo
function ejercicio1() {
  let num = parseFloat(prompt("Ingresa un número:"));
  if (num > 0) alert(`El número ${num} es positivo.`);
  else if (num < 0) alert(`El número ${num} es negativo.`);
  else alert(`El número ${num} es cero.`);
}

// Ejercicio 2: Costo de lápices
function ejercicio2() {
  let cantidad = parseInt(prompt("Cantidad de lápices:"));
  let precio = cantidad >= 1000 ? 0.85 : 0.90;
  let total = cantidad * precio;
  alert(`Total a pagar: $${total.toFixed(2)}`);
}

// Ejercicio 3: Descuento en trajes
function ejercicio3() {
  let precio = parseFloat(prompt("Precio del traje:"));
  let descuento = precio > 2500 ? 0.15 : 0.08;
  let final = precio * (1 - descuento);
  alert(`Precio final: $${final.toFixed(2)}`);
}

// Ejercicio 4: Costo de viaje por autobuses
function ejercicio4() {
  let tipo = prompt("Tipo de autobús (A/B/C):");
  let km = parseFloat(prompt("Distancia en km:"));
  let personas = parseInt(prompt("Número de personas:"));

  let costoPorKm;
  switch (tipo.toUpperCase()) {
    case "A": costoPorKm = 2.0; break;
    case "B": costoPorKm = 2.5; break;
    case "C": costoPorKm = 3.0; break;
    default: alert("Tipo de autobús inválido"); return;
  }

  if (personas < 20) personas = 20;
  let total = costoPorKm * km * personas;
  let porPersona = total / personas;
  alert(`Costo total: $${total.toFixed(2)} – Costo por persona: $${porPersona.toFixed(2)}`);
}

// Ejercicio 5: Consultorio médico – costo de citas
function ejercicio5() {
  let numCita = parseInt(prompt("Número de cita:"));
  let costo;
  if (numCita >= 1 && numCita <= 3) costo = 200;
  else if (numCita <= 5) costo = 150;
  else if (numCita <= 8) costo = 100;
  else costo = 50;

  let acumulado = 0;
  for (let i = 1; i <= numCita; i++) {
    if (i <= 3) acumulado += 200;
    else if (i <= 5) acumulado += 150;
    else if (i <= 8) acumulado += 100;
    else acumulado += 50;
  }
  alert(`Costo cita ${numCita}: $${costo} – Acumulado: $${acumulado}`);
}

// Ejercicio 6: Fábrica El Cometa – precio de venta
function ejercicio6() {
  let clave = parseInt(prompt("Clave del artículo (1–6):"));
  let materiaPrima = parseFloat(prompt("Costo de materia prima:"));

  let manoObra, gastosFab;
  switch (clave) {
    case 1: manoObra = 0.80; gastosFab = 0.28; break;
    case 2: manoObra = 0.85; gastosFab = 0.30; break;
    case 3: manoObra = 0.75; gastosFab = 0.35; break;
    case 4: manoObra = 0.75; gastosFab = 0.28; break;
    case 5: manoObra = 0.80; gastosFab = 0.30; break;
    case 6: manoObra = 0.85; gastosFab = 0.35; break;
    default: alert("Clave inválida"); return;
  }

  let mo = materiaPrima * manoObra;
  let gf = materiaPrima * gastosFab;
  let costoProduccion = materiaPrima + mo + gf;
  let precioVenta = costoProduccion * 1.45; // 45% utilidad
  alert(`Costo producción: $${costoProduccion.toFixed(2)} – Precio venta: $${precioVenta.toFixed(2)}`);
}

// Ejercicio 7: Banco XYZ – aumento de crédito
function ejercicio7() {
  let tipo = parseInt(prompt("Tipo de tarjeta (1,2,3, otro):"));
  let credito = parseFloat(prompt("Crédito actual:"));

  let aumento;
  if (tipo === 1) aumento = 0.25;
  else if (tipo === 2) aumento = 0.35;
  else if (tipo === 3) aumento = 0.40;
  else aumento = 0.50;

  let nuevoCredito = credito * (1 + aumento);
  alert(`Nuevo crédito: $${nuevoCredito.toFixed(2)}`);
}

// Ejercicio 8: Paquetería internacional – costo de envío
function ejercicio8() {
  let peso = parseFloat(prompt("Peso del paquete (kg):"));
  let zona = prompt("Zona de destino (América, Europa, Asia, África, Oceanía):");

  if (peso > 5) {
    alert("Error: el peso no puede exceder 5 kg.");
    return;
  }

  let costoKg;
  switch (zona.toLowerCase()) {
    case "américa": costoKg = 110; break;
    case "europa": costoKg = 120; break;
    case "asia": costoKg = 220; break;
    case "áfrica": costoKg = 250; break;
    case "oceania": costoKg = 300; break;
    default: alert("Zona inválida"); return;
  }
  let costo = peso * costoKg;
  alert(`Costo envío: $${costo}`);
}

// Ejercicio 9: Clasificación de edades
function ejercicio9() {
  let edad = parseInt(prompt("Ingresa la edad:"));
  let categoria;
  if (edad >= 1 && edad <= 3) categoria = "Infante";
  else if (edad <= 13) categoria = "Niño";
  else if (edad <= 17) categoria = "Adolescente";
  else if (edad <= 35) categoria = "Joven";
  else if (edad <= 64) categoria = "Adulto";
  else categoria = "Adulto mayor";
  alert(`Categoría: ${categoria}`);
}

// Ejercicio 10: Número equivalente a días de la semana
function ejercicio10() {
  let num = parseInt(prompt("Ingresa un número (1–7):"));
  let dia;
  switch (num) {
    case 1: dia = "Lunes"; break;
    case 2: dia = "Martes"; break;
    case 3: dia = "Miércoles"; break;
    case 4: dia = "Jueves"; break;
    case 5: dia = "Viernes"; break;
    case 6: dia = "Sábado"; break;
    case 7: dia = "Domingo"; break;
    default: dia = "Número inválido";
  }
  alert(dia);
}
