const empleados = {
  "76215932": { nombre: "Jose Leandro Quispe Arana", cargo: "Oficial de Cumplimiento" },
  "71776551": { nombre: "Rosa Maria Condori Jauregui", cargo: "Mesa de Partes Electronicas CPRD" },
  "73265269": { nombre: "Zecarlos Federico Fuentes Limaco", cargo: "Tecnologias de la Informacion" },
  "74737053": { nombre: "Claudia Analy Castro Chacaltana", cargo: "Departamento de Imagen" },
  "21564857": { nombre: "Jose Richard Almeyda Mateo", cargo: "Secretario General" },
  "21576278": { nombre: "Luigi Salvatore Tataje Palomino", cargo: "Administracion" },
  "71394390": { nombre: "Luisa Flavia Villarruel Cangre", cargo: "Jefatura del Area Asociados" },
  "72441349": { nombre: "Luz Maria Orizonda Valenzuela", cargo: "Area de Proyectos" },
  "70314763": { nombre: "Maria Josefina Cucho Garcia", cargo: "Protestos y Moras" },
  "72079543": { nombre: "Mirtha Esther Palomino Yactayo", cargo: "Facturacion y Cobranza" },
  "21400144": { nombre: "Raquel Angelica Garcia Minaya", cargo: "Placas de Rodaje" },
  "40294037": { nombre: "Rosa Pamela Salerno Garcia", cargo: "Certificacion de Origen" },
  "40768647": { nombre: "Roxana Lidia Mosayhuate Peña", cargo: "Area de Contabilidad" },
  "74076793": { nombre: "Silvio Antonio Arteaga Huaman", cargo: "Asistente Administrativo y Logistica" }
};

async function generarFirma() {
  const dni = document.getElementById("dni").value;
  const area = document.getElementById("area").value;
  const plantilla = document.getElementById("plantilla").value;

  let nombre = area;
  let cargo = "";

  if (empleados[dni]) {
    const partes = empleados[dni].nombre.trim().split(" ");


    let primerNombre = partes[0];
    let primerApellido = partes.length > 2 ? partes[partes.length - 2] : partes[1] || "";

    nombre = `${primerNombre} ${primerApellido}`;
    cargo = empleados[dni].cargo;
  }

  const response = await fetch(plantilla);
  let html = await response.text();

  html = html.replace("NOMBRE_AQUI", nombre);
  html = html.replace("CARGO_AQUI", cargo);

  document.getElementById("resultado").innerHTML = html;
}