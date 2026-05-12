const formulario = document.getElementById("formularioEncuesta");
const erroresDiv = document.getElementById("errores");
const resultadoDiv = document.getElementById("resultado");
const sumaPesosTexto = document.getElementById("sumaPesos");

function obtenerDatosAspectos() {
  const aspectos = [];

  for (let i = 1; i <= 5; i++) {
    const nombre = document.getElementById("aspecto" + i).value.trim();
    const calificacion = Number(document.getElementById("calificacion" + i).value);
    const peso = Number(document.getElementById("peso" + i).value);

    aspectos.push({
      numero: i,
      nombre: nombre,
      calificacion: calificacion,
      peso: peso
    });
  }

  return aspectos;
}

function calcularSumaPesos(aspectos) {
  let suma = 0;

  for (let i = 0; i < aspectos.length; i++) {
    if (!isNaN(aspectos[i].peso)) {
      suma += aspectos[i].peso;
    }
  }

  return suma;
}

function actualizarSumaPesos() {
  const aspectos = obtenerDatosAspectos();
  const suma = calcularSumaPesos(aspectos);

  sumaPesosTexto.textContent = suma + "%";
}

function validarDatos(cliente, sucursal, aspectos) {
  const errores = [];

  if (cliente === "") {
    errores.push("El nombre del cliente es obligatorio.");
  }

  if (sucursal === "") {
    errores.push("La sucursal visitada es obligatoria.");
  }

  for (let i = 0; i < aspectos.length; i++) {
    const aspecto = aspectos[i];

    if (aspecto.nombre === "") {
      errores.push("El nombre del aspecto " + aspecto.numero + " es obligatorio.");
    }

    if (isNaN(aspecto.calificacion) || aspecto.calificacion < 1 || aspecto.calificacion > 5) {
      errores.push("La calificación del aspecto " + aspecto.numero + " debe estar entre 1 y 5.");
    }

    if (isNaN(aspecto.peso) || aspecto.peso < 0 || aspecto.peso > 100) {
      errores.push("El peso del aspecto " + aspecto.numero + " debe estar entre 0 y 100.");
    }
  }

  const sumaPesos = calcularSumaPesos(aspectos);

  if (sumaPesos !== 100) {
    errores.push("Los pesos deben sumar 100% (actual: " + sumaPesos + "%).");
  }

  return errores;
}

function calcularSatisfaccion(aspectos) {
  let satisfaccion = 0;

  for (let i = 0; i < aspectos.length; i++) {
    satisfaccion += aspectos[i].calificacion * aspectos[i].peso / 100;
  }

  return satisfaccion;
}

function obtenerCategoria(satisfaccion) {
  if (satisfaccion >= 4.5 && satisfaccion <= 5) {
    return "Cliente Promotor";
  } else if (satisfaccion >= 3.5 && satisfaccion < 4.5) {
    return "Cliente Satisfecho";
  } else if (satisfaccion >= 2.5 && satisfaccion < 3.5) {
    return "Cliente Neutral";
  } else {
    return "Cliente Detractor";
  }
}

function obtenerClaseCategoria(categoria) {
  if (categoria === "Cliente Promotor") {
    return "promotor";
  } else if (categoria === "Cliente Satisfecho") {
    return "satisfecho";
  } else if (categoria === "Cliente Neutral") {
    return "neutral";
  } else {
    return "detractor";
  }
}

function mostrarErrores(errores) {
  erroresDiv.innerHTML = 
    "<strong>Corrige los siguientes errores:</strong><ul><li>" + 
    errores.join("</li><li>") + 
    "</li></ul>";

  erroresDiv.classList.remove("oculto");
  resultadoDiv.className = "resultado oculto";
}

function mostrarResultado(cliente, sucursal, satisfaccion, categoria) {
  const claseCategoria = obtenerClaseCategoria(categoria);

  resultadoDiv.innerHTML =
    "Cliente: " + cliente + "<br>" +
    "Sucursal: " + sucursal + "<br>" +
    "Puntaje de satisfacción: " + satisfaccion.toFixed(2) + "<br>" +
    "Categoría: " + categoria;

  resultadoDiv.className = "resultado " + claseCategoria;
  erroresDiv.classList.add("oculto");
}

formulario.addEventListener("submit", function(evento) {
  evento.preventDefault();

  const cliente = document.getElementById("cliente").value.trim();
  const sucursal = document.getElementById("sucursal").value.trim();
  const aspectos = obtenerDatosAspectos();

  actualizarSumaPesos();

  const errores = validarDatos(cliente, sucursal, aspectos);

  if (errores.length > 0) {
    mostrarErrores(errores);
    return;
  }

  const satisfaccion = calcularSatisfaccion(aspectos);
  const categoria = obtenerCategoria(satisfaccion);

  mostrarResultado(cliente, sucursal, satisfaccion, categoria);
});

for (let i = 1; i <= 5; i++) {
  document.getElementById("peso" + i).addEventListener("input", actualizarSumaPesos);
}

actualizarSumaPesos();