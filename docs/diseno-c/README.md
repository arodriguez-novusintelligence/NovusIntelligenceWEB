# DISEÑO-C · Tarea 9 de #15

Pruebas locales de Chrome sobre DISEÑO-A (#30, f61c153). Cada fila muestra el mismo estado en las cuatro combinaciones. D08 y D11 quedan para la integración posterior.

| Vista | 390 claro | 390 oscuro | 1440 claro | 1440 oscuro |
| --- | --- | --- | --- | --- |
| D01 | [Ver](D01-390-light.jpg) | [Ver](D01-390-dark.jpg) | [Ver](D01-1440-light.jpg) | [Ver](D01-1440-dark.jpg) |
| D02 | [Ver](D02-390-light.jpg) | [Ver](D02-390-dark.jpg) | [Ver](D02-1440-light.jpg) | [Ver](D02-1440-dark.jpg) |
| D03 | [Ver](D03-390-light.jpg) | [Ver](D03-390-dark.jpg) | [Ver](D03-1440-light.jpg) | [Ver](D03-1440-dark.jpg) |
| D04 | [Ver](D04-390-light.jpg) | [Ver](D04-390-dark.jpg) | [Ver](D04-1440-light.jpg) | [Ver](D04-1440-dark.jpg) |
| D05 | [Ver](D05-390-light.jpg) | [Ver](D05-390-dark.jpg) | [Ver](D05-1440-light.jpg) | [Ver](D05-1440-dark.jpg) |
| D06 | [Ver](D06-390-light.jpg) | [Ver](D06-390-dark.jpg) | [Ver](D06-1440-light.jpg) | [Ver](D06-1440-dark.jpg) |
| D07 | [Ver](D07-390-light.jpg) | [Ver](D07-390-dark.jpg) | [Ver](D07-1440-light.jpg) | [Ver](D07-1440-dark.jpg) |
| D09 | [Ver](D09-390-light.jpg) | [Ver](D09-390-dark.jpg) | [Ver](D09-1440-light.jpg) | [Ver](D09-1440-dark.jpg) |
| D10 | [Ver](D10-390-light.jpg) | [Ver](D10-390-dark.jpg) | [Ver](D10-1440-light.jpg) | [Ver](D10-1440-dark.jpg) |
| D12 | [Ver](D12-390-light.jpg) | [Ver](D12-390-dark.jpg) | [Ver](D12-1440-light.jpg) | [Ver](D12-1440-dark.jpg) |
| D13 | [Ver](D13-390-light.jpg) | [Ver](D13-390-dark.jpg) | [Ver](D13-1440-light.jpg) | [Ver](D13-1440-dark.jpg) |
| agentes | [Ver](agentes-390-light.jpg) | [Ver](agentes-390-dark.jpg) | [Ver](agentes-1440-light.jpg) | [Ver](agentes-1440-dark.jpg) |
| asesor | [Ver](asesor-390-light.jpg) | [Ver](asesor-390-dark.jpg) | [Ver](asesor-1440-light.jpg) | [Ver](asesor-1440-dark.jpg) |
| contacto | [Ver](contacto-390-light.jpg) | [Ver](contacto-390-dark.jpg) | [Ver](contacto-1440-light.jpg) | [Ver](contacto-1440-dark.jpg) |

## Reproducción

Con Chrome instalado, ejecutar en la raíz del worktree.

```sh
npm ci
npm run lint
npm test
npm run build
npm run preview -- --host 127.0.0.1 --port 49139 --strictPort
```

En otra terminal, ejecutar `npm run qa:tema`. Con `npm run qa:tema -- --capturas` los JPEG se guardan en la carpeta temporal indicada por consola. Para cambiar el puerto usa `QA_PORT`. La prueba de navegador es independiente de las pruebas de Node. Ver también [P7](../qa-p7.md). Solo permite peticiones GET al servidor local y usa datos simulados. Las imágenes recortan el componente y ocultan las superposiciones fijas durante la captura.

## Comprobaciones

- El reloj local de Madrid y Bogotá resuelve 00:00 y 06:59 en oscuro, 07:00 y 18:59 en claro y 19:00 en oscuro. Los límites se configuran en `src/theme/themeCore.ts` y se replican en el arranque de `index.html`.
- El selector manual prevalece tras recargar y navegar. Automático restablece el horario. Si se bloquea el almacenamiento, se puede cambiar de tema por teclado y la recarga recupera Automático.
- D02 conserva el importe y el foco al cruzar las 07:00 con temporizador y al simular la vuelta a la pestaña después de las 19:00.
- Otra pestaña cambia `novus-theme` en ambos sentidos. Se compara el nodo enfocado, el contenido, los valores, la selección, la ruta, el desplazamiento y el contador de inicios. Incluye carrito D01, error D02, guion D07, filtros D09, asesor, formulario sin envío y paso multiagente.
- Se comprueba el ancho del documento con movimiento reducido. El diagrama muestra los nodos en cuadrícula en pantallas pequeñas y las conexiones SVG en escritorio.

La matriz cubre Chrome con anchos emulados. La revisión de otros navegadores, dispositivos físicos y la integración con DISEÑO-B corresponden a P7. En contacto conviene revisar el contraste de los bordes de campos vacíos con DISEÑO-B.
