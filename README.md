# Color Picker Pro

¡Bienvenido a Color Picker Pro! Este proyecto consiste en una extensión de navegador minimalista y rápida para capturar colores de la pantalla, creada utilizando HTML, CSS, JavaScript y la API nativa del navegador.

[Captura de pantalla de la extensión](screenshot/preview.png)

## Descripción

Esta extensión permite a los desarrolladores y diseñadores extraer el color exacto de cualquier píxel en su pantalla (ya sea texto, imágenes o fondos) con un solo clic. Ha sido creada como una herramienta de productividad ligera, evitando el uso de recursos innecesarios al aprovechar las funciones nativas de los navegadores basados en Chromium.

## Tecnologías Utilizadas

- **HTML**: Utilizado para estructurar el panel de la extensión (popup).
- **CSS**: Empleado para darle un diseño moderno, limpio y responsivo a la interfaz.
- **JavaScript (Vanilla)**: Usado para implementar la lógica de conversión de colores y el manejo del estado.
- **EyeDropper API**: Tecnología nativa del navegador utilizada para la herramienta de captura de color a nivel de sistema.
- **Chrome Storage API**: Empleada para guardar las preferencias del usuario (memoria de sesión).

## Características

- **Captura precisa:** Selecciona colores de cualquier elemento visible en la pantalla.
- **Conversión en tiempo real:** Soporte y transformación instantánea entre formatos HEX y RGB.
- **Auto-Copiar:** Opción para copiar automáticamente el código del color al portapapeles tras la selección.
- **Memoria inteligente:** Recuerda tu último color y formato elegido incluso después de cerrar la extensión.
- **Diseño ultraligero:** Sin dependencias ni librerías externas.

## Cómo Usar

1. Fija la extensión en la barra de tareas de tu navegador.
2. Haz clic en el icono de **Color Picker Pro** (el diseño pixel art) para abrir el panel.
3. Haz clic en el botón del **cuentagotas** y selecciona cualquier color en tu pantalla.
4. Alterna entre las pestañas **Hex** y **RGB** según el formato que necesites.
5. Usa el botón de copiar para guardar el valor manualmente, o deja marcada la casilla "Auto copiar" para mayor velocidad.

## Instalación Local

Si deseas ejecutar y probar esta extensión en tu máquina local, sigue estos pasos:

1. Clona el repositorio en tu máquina local:
   ```bash
   git clone [https://github.com/Ayr0x/color-picker-pro.git](https://github.com/Ayr0x/color-picker-pro.git)

2. Ve a la barra de direcciones de tu navegador y escribe:
   **chrome://extensions/** o **edge://extensions/**

3. Activa el **Modo de desarrollador** arriba a la derecha.

4. Haz clic en el botón **Cargar descomprimida** y selecciona la carpeta color-picker-pro.

5. Busca el icono de la pieza de rompecabezas en tu navegador, fija tu nueva extensión y haz clic en ella.

## Despliegue

Actualmente, este proyecto está diseñado para ser cargado localmente en modo desarrollador. Al ser de código abierto, cualquier actualización subida a este repositorio puede ser descargada e instalada en el navegador actualizando la carpeta local desde la página de extensiones.

## Contribuciones

Las contribuciones son bienvenidas. Si tienes ideas o mejoras (como añadir nuevos formatos de color o historial), siéntete libre de hacer un fork del proyecto, realizar cambios y enviar un pull request.

## Autor

Este proyecto fue creado por **Ayr0x Tech**. Puedes encontrar más sobre mi trabajo en [GitHub](https://github.com/Ayr0x).

## Licencia

Este proyecto está bajo la Licencia MIT. Puedes hacer uso, modificar y distribuir el código según los términos de esta licencia.