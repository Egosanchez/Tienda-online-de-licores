
Proyecto web de una botillería online, incluye las siguientes funciones: registro de usuario, inicio de sesión, catálogo con
máximo 5 unidades por producto para agregar, carrito, pago simulado con tarjeta de prueba y
boleta en PDF descargable.

##Aclaraciones

Este proyecto puede probarse desde cualquier computador,
debido a que no es necesario instalar o activar herramientas externas del repositorio para usarlo.


Cómo probar el sitio web correctamente
Inicia sesión con la cuenta de prueba: usuario `demo` / contraseña `demo1234` o crea una propia en "Registro".
- Agrega productos a su elección con máximo 5 unidades cada uno. Nota: No puedes proceder al pago si no tienes productos en el carrito.
- Teniendo al menos un producto en el carrito, entra a "Ver carrito", presiona "Proceder al pago".
- Tarjeta de pago aprobada: `4242 4242 4242 4242` o `5555 5555 5555 4444`
- Tarjeta rechazada: `1111 1111 1111 1111`
- Fecha de expiración futura (ej. `12/30`) y CVV de 3 dígitos.
- Al realizar el pago, se descarga la boleta en formato PDF.



Esta versión es 100 % estática (HTML + CSS + JS) para funcionar en GitHub Pages.
Las cuentas se guardan en el `localStorage` del navegador de cada visitante y la
sesión en `sessionStorage`; no hay servidor ni base de datos, y es una simulación
pensada para demostración.

