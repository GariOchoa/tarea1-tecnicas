// Ejercicio 11: N números positivos o negativos
function ejercicio11() {
  let n = parseInt(prompt("¿Cuántos números vas a ingresar?"));
  let i = 0, resultados = [];
  while (i < n) {
    let num = parseFloat(prompt(`Número ${i+1}:`));
    if (num > 0) resultados.push(`${num} es positivo`);
    else if (num < 0) resultados.push(`${num} es negativo`);
    else resultados.push(`${num} es neutro`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 12: N compras de lápices
function ejercicio12() {
  let n = parseInt(prompt("¿Cuántos pedidos de lápices?"));
  let i = 0, resultados = [];
  while (i < n) {
    let cant = parseInt(prompt(`Pedido ${i+1} → Cantidad de lápices:`));
    let precio = cant >= 1000 ? 0.85 : 0.90;
    let total = cant * precio;
    resultados.push(`Pedido ${i+1}: $${total.toFixed(2)}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 13: N compras de trajes
function ejercicio13() {
  let n = parseInt(prompt("¿Cuántos trajes?"));
  let i = 0, resultados = [];
  while (i < n) {
    let precio = parseFloat(prompt(`Traje ${i+1} → Precio:`));
    let descuento = precio > 2500 ? 0.15 : 0.08;
    let final = precio * (1 - descuento);
    resultados.push(`Traje ${i+1}: $${final.toFixed(2)}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 14: N viajes en autobús
function ejercicio14() {
  let n = parseInt(prompt("¿Cuántos viajes?"));
  let i = 0, resultados = [];
  while (i < n) {
    let tipo = prompt(`Viaje ${i+1} → Tipo autobús (A/B/C):`);
    let km = parseFloat(prompt(`Viaje ${i+1} → Distancia (km):`));
    let personas = parseInt(prompt(`Viaje ${i+1} → Personas:`));
    if (personas < 20) personas = 20;
    let costoKm = tipo.toUpperCase() === "A" ? 2.0 : tipo.toUpperCase() === "B" ? 2.5 : 3.0;
    let total = costoKm * km * personas;
    let porPersona = total / personas;
    resultados.push(`Viaje ${i+1}: Total $${total.toFixed(2)} – Por persona $${porPersona.toFixed(2)}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 15: N pacientes en consultorio
function ejercicio15() {
  let n = parseInt(prompt("¿Cuántos pacientes?"));
  let i = 0, acumulado = 0, resultados = [];
  while (i < n) {
    let cita = parseInt(prompt(`Paciente ${i+1} → Número de cita:`));
    let costo;
    if (cita <= 3) costo = 200;
    else if (cita <= 5) costo = 150;
    else if (cita <= 8) costo = 100;
    else costo = 50;
    acumulado += costo;
    resultados.push(`Cita ${cita}: $${costo} – Acumulado: $${acumulado}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 16: N artículos de la Fábrica
function ejercicio16() {
  let n = parseInt(prompt("¿Cuántos artículos?"));
  let i = 0, resultados = [];
  while (i < n) {
    let clave = parseInt(prompt(`Artículo ${i+1} → Clave (1–6):`));
    let mp = parseFloat(prompt(`Artículo ${i+1} → Materia prima:`));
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
    let costoProd = mp + mo + gf;
    let precioVenta = costoProd * 1.45;
    resultados.push(`Artículo ${i+1}: PV = $${precioVenta.toFixed(2)}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 17: N clientes del banco
function ejercicio17() {
  let n = parseInt(prompt("¿Cuántos clientes?"));
  let i = 0, resultados = [];
  while (i < n) {
    let tipo = parseInt(prompt(`Cliente ${i+1} → Tipo tarjeta (1–3):`));
    let credito = parseFloat(prompt(`Cliente ${i+1} → Crédito actual:`));
    let aumento = tipo === 1 ? 0.25 : tipo === 2 ? 0.35 : tipo === 3 ? 0.40 : 0.50;
    let nuevo = credito * (1 + aumento);
    resultados.push(`Cliente ${i+1}: Nuevo crédito $${nuevo.toFixed(2)}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 18: N paquetes en paquetería
function ejercicio18() {
  let n = parseInt(prompt("¿Cuántos paquetes?"));
  let i = 0, resultados = [];
  while (i < n) {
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
        default: resultados.push("Zona inválida"); i++; continue;
      }
      let costo = peso * costoKg;
      resultados.push(`Paquete ${i+1}: Costo envío $${costo}`);
    }
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 19: N personas con clasificación de edades
function ejercicio19() {
  let n = parseInt(prompt("¿Cuántas personas?"));
  let i = 0, resultados = [];
  while (i < n) {
    let edad = parseInt(prompt(`Persona ${i+1} → Edad:`));
    let cat;
    if (edad <= 3) cat = "Infante";
    else if (edad <= 13) cat = "Niño";
    else if (edad <= 17) cat = "Adolescente";
    else if (edad <= 35) cat = "Joven";
    else if (edad <= 64) cat = "Adulto";
    else cat = "Adulto mayor";
    resultados.push(`${edad} → ${cat}`);
    i++;
  }
  alert(resultados.join("\n"));
}

// Ejercicio 20: N números → días de la semana
function ejercicio20() {
  let n = parseInt(prompt("¿Cuántos números?"));
  let i = 0, resultados = [];
  while (i < n) {
    let num = parseInt(prompt(`Número ${i+1}:`));
    let dia;
    switch (num) {
      case 1: dia = "Lunes"; break;
      case 2: dia = "Martes"; break;
      case 3: dia = "Miércoles"; break;
      case 4: dia = "Jueves"; break;
      case 5: dia = "Viernes"; break;
      case 6: dia = "Sábado"; break;
      case 7: dia = "Domingo"; break;
      default: dia = "Error";
    }
    resultados.push(`${num} → ${dia}`);
    i++;
  }
  alert(resultados.join("\n"));
}
