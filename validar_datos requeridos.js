function validarCamposObligatorios(nombreCompleto, correo, rol) {
  // Quitamos espacios en blanco al inicio y al final para evitar textos vacíos como "   "
  const nombreLimpio = nombreCompleto.trim();
  const correoLimpio = correo.trim();
  const rolLimpio = rol.trim();

  if (nombreLimpio === "") {
    return {
      esValido: false,
      mensaje: "Error: Falta ingresar el Nombre completo."
    };
  }

  if (correoLimpio === "") {
    return {
      esValido: false,
      mensaje: "Error: Falta ingresar el Correo electrónico."
    };
  }

  if (rolLimpio === "") {
    return {
      esValido: false,
      mensaje: "Error: Falta seleccionar un Rol."
    };
  }

  return {
    esValido: true,
    mensaje: "Campos obligatorios completos. El registro puede continuar."
  };
}

// Ejemplos de ejecución para probar en consola
console.log(validarCamposObligatorios("Ana López", "ana@empresa.com", "Editor")); // Sí pasa la validación, cumple con todos los datos requeridos
console.log(validarCamposObligatorios("", "ana@empresa.com", "Editor")); // No pasa la validación, falta nombre
console.log(validarCamposObligatorios("Ana López", "   ", "Admin")); // No pasa la validación, falta correo
console.log(validarCamposObligatorios("Ana López", "ana@empresa.com", "")); // No pasa la validación, falta rol
