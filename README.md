# Botica Santa Rosa · Kit Verano Protegido

Página de una sola pantalla hecha con HTML, CSS y JavaScript. No necesita servidor, instalación de paquetes ni librerías externas. Abre `index.html` en el navegador para usarla.

## Cómo cambiar precios y contenido

Abre `script.js` y edita el objeto `CONFIG` que aparece al inicio del archivo:

- `kitPrice`: precio de un kit.
- `kitContents`: lista de productos que aparecen en la tarjeta.
- `separatePrice`: precio de los productos por separado, usado para calcular el ahorro mostrado.
- `shipping.surco`: costo de envío a Santiago de Surco.
- `shipping.surcoFreeFrom`: subtotal desde el que el envío a Santiago de Surco es gratis.
- `shipping.otherDistricts`: distritos que usan la tarifa estándar de delivery.
- `shipping.otherDistrictPrice`: tarifa para Barranco, Chorrillos y San Borja.

Escribe los precios como números, sin `S/`; por ejemplo, `79.90`. La página calcula los totales y los muestra con dos decimales. El número de WhatsApp se puede cambiar en `whatsappNumber` dentro del mismo objeto `CONFIG`, incluyendo el código de país y sin el signo `+`.

Los precios actuales son valores referenciales de ejemplo.
