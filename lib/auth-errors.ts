export function traducirErrorAutenticacion(message: string) {
  const normalizedMessage = message.toLowerCase();

  if (normalizedMessage.includes("invalid login credentials")) {
    return "El correo electrónico o la contraseña no son correctos.";
  }
  if (normalizedMessage.includes("email not confirmed")) {
    return "Confirma tu correo electrónico antes de iniciar sesión.";
  }
  if (normalizedMessage.includes("user already registered")) {
    return "Ya existe una cuenta con este correo electrónico.";
  }
  if (normalizedMessage.includes("password should be")) {
    return "La contraseña no cumple los requisitos de seguridad.";
  }
  if (normalizedMessage.includes("email rate limit")) {
    return "Has realizado demasiados intentos. Espera unos minutos e inténtalo de nuevo.";
  }

  return "No se ha podido completar la operación. Revisa los datos e inténtalo de nuevo.";
}
