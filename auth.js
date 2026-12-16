// =====================================================
// auth.js - Registro e inicio de sesión SIN servidor
// Reemplaza a conexion.php, login.php, logout.php y procesar_registro.php
//   - Los usuarios se guardan en localStorage (en el navegador de cada visitante)
//   - La sesión activa se guarda en sessionStorage (se borra al cerrar la pestaña)
// Es una simulación pensada para demostración: no es seguridad real.
// =====================================================
const Auth = (() => {
  const CLAVE_USUARIOS = "botilleria_usuarios";
  const CLAVE_SESION = "botilleria_sesion";

  // Cuenta de prueba para que quien visite el proyecto pueda entrar de inmediato
  const USUARIO_DEMO = {
    usuario: "demo",
    email: "demo@correo.com",
    direccion: "Calle Demo 123",
    telefono: "900000000",
    password: "demo1234",
  };

  function leerUsuarios() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE_USUARIOS)) || [];
    } catch (e) {
      return [];
    }
  }

  function guardarUsuarios(lista) {
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(lista));
  }

  // Equivalente a password_hash() de PHP: nunca se guarda la contraseña en texto plano
  async function hashPassword(texto) {
    if (window.crypto && window.crypto.subtle) {
      const datos = new TextEncoder().encode(texto);
      const buf = await window.crypto.subtle.digest("SHA-256", datos);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    }
    return "plain:" + texto; // respaldo si el navegador no soporta crypto.subtle
  }

  async function asegurarUsuarioDemo() {
    const usuarios = leerUsuarios();
    if (!usuarios.some((u) => u.usuario === USUARIO_DEMO.usuario)) {
      usuarios.push({
        usuario: USUARIO_DEMO.usuario,
        email: USUARIO_DEMO.email,
        direccion: USUARIO_DEMO.direccion,
        telefono: USUARIO_DEMO.telefono,
        password: await hashPassword(USUARIO_DEMO.password),
      });
      guardarUsuarios(usuarios);
    }
  }

  // Equivalente a procesar_registro.php
  async function registrar({ usuario, email, password, direccion, telefono }) {
    usuario = usuario.trim();
    email = email.trim();
    direccion = direccion.trim();
    telefono = telefono.trim();

    const usuarios = leerUsuarios();
    let mensaje = "";
    const dup = usuarios.find(
      (u) =>
        u.usuario.toLowerCase() === usuario.toLowerCase() ||
        u.email.toLowerCase() === email.toLowerCase() ||
        u.direccion.toLowerCase() === direccion.toLowerCase() ||
        u.telefono === telefono
    );

    if (dup) {
      if (dup.usuario.toLowerCase() === usuario.toLowerCase()) mensaje = "El nombre de usuario ya existe.";
      if (dup.email.toLowerCase() === email.toLowerCase()) mensaje = "El correo electrónico ya está registrado.";
      if (dup.direccion.toLowerCase() === direccion.toLowerCase()) mensaje = "La dirección ya está registrada.";
      if (dup.telefono === telefono) mensaje = "El teléfono ya está registrado.";
      return { ok: false, mensaje };
    }

    usuarios.push({
      usuario,
      email,
      direccion,
      telefono,
      password: await hashPassword(password),
    });
    guardarUsuarios(usuarios);
    return { ok: true };
  }

  // Equivalente a login.php
  async function iniciarSesion(usuario, password) {
    await asegurarUsuarioDemo();
    const usuarios = leerUsuarios();
    const hash = await hashPassword(password);
    const user = usuarios.find(
      (u) => u.usuario.toLowerCase() === usuario.trim().toLowerCase() && u.password === hash
    );
    if (!user) return { ok: false };

    sessionStorage.setItem(
      CLAVE_SESION,
      JSON.stringify({ nombre: user.usuario, email: user.email, direccion: user.direccion })
    );
    return { ok: true };
  }

  function obtenerSesion() {
    try {
      return JSON.parse(sessionStorage.getItem(CLAVE_SESION));
    } catch (e) {
      return null;
    }
  }

  // Equivalente a logout.php
  function cerrarSesion() {
    sessionStorage.removeItem(CLAVE_SESION);
    window.location.href = "login.html";
  }

  // Equivalente a la verificación de $_SESSION al inicio de pagina_privada.php
  function exigirSesion() {
    const sesion = obtenerSesion();
    if (!sesion) {
      window.location.replace("login.html");
      return null;
    }
    window.usuarioLogueado = {
      nombre: sesion.nombre,
      email: sesion.email || "No disponible",
      direccion: sesion.direccion || "No registrada",
    };
    return sesion;
  }

  return { registrar, iniciarSesion, obtenerSesion, cerrarSesion, exigirSesion, asegurarUsuarioDemo };
})();
