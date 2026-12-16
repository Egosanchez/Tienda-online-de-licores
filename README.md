# 🍾 Pa' Matar la Sed – Tienda de licores online

Proyecto web de una botillería online: registro, inicio de sesión, catálogo con
máximo 5 unidades por producto, carrito, pago simulado con tarjeta de prueba y
boleta en PDF descargable.

## 🔗 Probar en línea

**https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/**

(No requiere instalar nada ni usar XAMPP.)

## Cómo probarlo

- Cuenta de prueba: usuario `demo` / contraseña `demo1234` (o crea una propia en *Registro*).
- Tarjeta de pago aprobada: `4242 4242 4242 4242` o `5555 5555 5555 4444`
- Tarjeta rechazada: `1111 1111 1111 1111`
- Fecha de expiración futura (ej. `12/30`) y CVV de 3 dígitos.

## Nota técnica

Esta versión es 100 % estática (HTML + CSS + JS) para funcionar en GitHub Pages.
Las cuentas se guardan en el `localStorage` del navegador de cada visitante y la
sesión en `sessionStorage`; no hay servidor ni base de datos, y es una simulación
pensada para demostración.

La versión original con PHP + MySQL (XAMPP) está en el commit/rama anterior.
