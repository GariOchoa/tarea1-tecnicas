// Ejercicio 21: Clasificación de números en un arreglo
function ejercicio21() {
  let entrada = prompt("Ingresa números separados por comas:");
  let numeros = entrada.split(",").map(Number);
  let resultados = [];
  for (let i = 0; i < numeros.length; i++) {
    if (numeros[i] > 0) resultados.push(`${numeros[i]} es positivo`);
    else if (numeros[i] < 0) resultados.push(`${numeros[i]} es negativo`);
    else resultados.push(`${numeros[i]} es neutro`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 22: Costo de pedidos de lápices en arreglo
function ejercicio22() {
  let entrada = prompt("Ingresa cantidades de lápices separadas por comas:");
  let pedidos = entrada.split(",").map(Number);
  let resultados = [];
  for (let i = 0; i < pedidos.length; i++) {
    let precio = pedidos[i] >= 1000 ? 0.85 : 0.90;
    let total = pedidos[i] * precio;
    resultados.push(`Pedido ${i+1}: $${total.toFixed(2)}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 23: Precios de trajes en arreglo
function ejercicio23() {
  let entrada = prompt("Ingresa precios de trajes separados por comas:");
  let precios = entrada.split(",").map(Number);
  let resultados = [];
  for (let i = 0; i < precios.length; i++) {
    let descuento = precios[i] > 2500 ? 0.15 : 0.08;
    let final = precios[i] * (1 - descuento);
    resultados.push(`Traje ${i+1}: $${final.toFixed(2)}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 24: Datos de viajes en arreglo
function ejercicio24() {
  let n = parseInt(prompt("Número de viajes:"));
  let resultados = [];
  for (let i = 0; i < n; i++) {
    let tipo = prompt(`Viaje ${i+1} → Tipo de autobús (A/B/C):`);
    let km = parseFloat(prompt(`Viaje ${i+1} → Distancia (km):`));
    let personas = parseInt(prompt(`Viaje ${i+1} → Personas:`));
    if (personas < 20) personas = 20;

    let costoKm = tipo.toUpperCase() === "A" ? 2.0 : tipo.toUpperCase() === "B" ? 2.5 : 3.0;
    let total = costoKm * km * personas;
    let porPersona = total / personas;
    resultados.push(`Viaje ${i+1}: Total $${total.toFixed(2)} – Por persona $${porPersona.toFixed(2)}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 25: Citas médicas en arreglo
function ejercicio25() {
  let entrada = prompt("Ingresa números de citas separados por comas:");
  let citas = entrada.split(",").map(Number);
  let acumulado = 0, resultados = [];
  for (let i = 0; i < citas.length; i++) {
    let c = citas[i], costo;
    if (c <= 3) costo = 200;
    else if (c <= 5) costo = 150;
    else if (c <= 8) costo = 100;
    else costo = 50;
    acumulado += costo;
    resultados.push(`Cita ${c}: $${costo} – Acumulado: $${acumulado}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 26: Artículos de la fábrica en arreglo
function ejercicio26() {
  let n = parseInt(prompt("Número de artículos:"));
  let resultados = [];
  for (let i = 0; i < n; i++) {
    let clave = parseInt(prompt(`Artículo ${i+1} → Clave (1–6):`));
    let mp = parseFloat(prompt(`Artículo ${i+1} → Costo de materia prima:`));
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
    let mo = mp * manoObra;
    let gf = mp * gastosFab;
    let costoProduccion = mp + mo + gf;
    let precioVenta = costoProduccion * 1.45;
    resultados.push(`Artículo ${i+1}: PV = $${precioVenta.toFixed(2)}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 27: Clientes del banco en arreglo
function ejercicio27() {
  let n = parseInt(prompt("Número de clientes:"));
  let resultados = [];
  for (let i = 0; i < n; i++) {
    let tipo = parseInt(prompt(`Cliente ${i+1} → Tipo tarjeta (1–3):`));
    let credito = parseFloat(prompt(`Cliente ${i+1} → Crédito actual:`));
    let aumento = tipo === 1 ? 0.25 : tipo === 2 ? 0.35 : tipo === 3 ? 0.40 : 0.50;
    let nuevo = credito * (1 + aumento);
    resultados.push(`Cliente ${i+1}: Nuevo crédito $${nuevo.toFixed(2)}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 28: Paquetes de paquetería en arreglo
function ejercicio28() {
  let n = parseInt(prompt("Número de paquetes:"));
  let resultados = [];
  for (let i = 0; i < n; i++) {
    let peso = parseFloat(prompt(`Paquete ${i+1} → Peso (kg):`));
    let zona = prompt(`Paquete ${i+1} → Zona destino:`);
    if (peso > 5) {
      resultados.push(`Paquete ${i+1}: Error, excede 5 kg`);
    } else {
      let costoKg;
      switch (zona.toLowerCase()) {
        case "américa": costoKg = 110; break;
        case "europa": costoKg = 120; break;
        case "asia": costoKg = 220; break;
        case "áfrica": costoKg = 250; break;
        case "oceania": costoKg = 300; break;
        default: resultados.push("Zona inválida"); continue;
      }
      let costo = peso * costoKg;
      resultados.push(`Paquete ${i+1}: Costo envío $${costo}`);
    }
  }
  alert(resultados.join("\n"));
}

// Ejercicio 29: Clasificación de edades en arreglo
function ejercicio29() {
  let entrada = prompt("Ingresa edades separadas por comas:");
  let edades = entrada.split(",").map(Number);
  let resultados = [];
  for (let i = 0; i < edades.length; i++) {
    let edad = edades[i], cat;
    if (edad <= 3) cat = "Infante";
    else if (edad <= 13) cat = "Niño";
    else if (edad <= 17) cat = "Adolescente";
    else if (edad <= 35) cat = "Joven";
    else if (edad <= 64) cat = "Adulto";
    else cat = "Adulto mayor";
    resultados.push(`${edad} → ${cat}`);
  }
  alert(resultados.join("\n"));
}

// Ejercicio 30: Días de la semana en arreglo
function ejercicio30() {
  let entrada = prompt("Ingresa números (1–7) separados por comas:");
  let nums = entrada.split(",").map(Number);
  let resultados = [];
  for (let i = 0; i < nums.length; i++) {
    let dia;
    switch (nums[i]) {
      case 1: dia = "Lunes"; break;
      case 2: dia = "Martes"; break;
      case 3: dia = "Miércoles"; break;
      case 4: dia = "Jueves"; break;
      case 5: dia = "Viernes"; break;
      case 6: dia = "Sábado"; break;
      case 7: dia = "Domingo"; break;
      default: dia = "Error";
    }
    resultados.push(`${nums[i]} → ${dia}`);
  }
  alert(resultados.join("\n"));
}
