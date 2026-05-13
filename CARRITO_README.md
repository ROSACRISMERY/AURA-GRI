# Carrito de Compras - Aura by Griss

## Descripción General

Se ha implementado un **carrito de compras completamente funcional** para tu sitio web de perfumes "Aura by Griss". El carrito es responsivo y utiliza `localStorage` para persistir los datos incluso después de cerrar el navegador.

## Archivos Creados

### 1. **cart.js**
- Archivo JavaScript principal que contiene toda la lógica del carrito
- **Funcionalidades:**
  - Agregar productos al carrito
  - Eliminar productos
  - Cambiar cantidades
  - Calcular totales
  - Almacenar datos en localStorage
  - Mostrar notificaciones de confirmación
  - Abrir modal del carrito
  - Procesar el pago (simulado)

### 2. **carrito.html**
- Página completa del carrito de compras
- Muestra todos los productos agregados
- Permite modificar cantidades
- Calcula automáticamente subtotal, impuestos y total
- Incluye un resumen del pedido

## Características del Carrito

### ✨ Funcionalidades Principales

1. **Agregar Productos**
   - Botón "Agregar al Carrito" en cada página de marca
   - Notificación visual al agregar un producto
   - Contador en el header que se actualiza automáticamente

2. **Modal del Carrito**
   - Haz clic en el icono del carrito en el header
   - Vista previa rápida de los productos
   - Opciones para eliminar o cambiar cantidades
   - Botón rápido para "Ver Carrito Completo"

3. **Página del Carrito** (carrito.html)
   - Vista detallada de todos los productos
   - Control de cantidades con botones +/-
   - Cuadro de resumen lateral con:
     - Subtotal
     - Envío (Gratis)
     - Impuestos (10%)
     - Total final
   - Botón para proceder al pago

4. **Almacenamiento Local**
   - Los datos se guardan en `localStorage`
   - El carrito persiste incluso tras cerrar el navegador
   - Los datos se sincronizan entre todas las páginas

### 🛍️ Productos Disponibles

**Dior (3 productos)**
- Dior Sauvage - $89.99
- Dior Bleu - $79.99
- Hypnotic Poison - $84.99

**Chanel (3 productos)**
- Chanel Nº 5 - $99.99
- Coco Chanel - $94.99
- Chance Chanel - $89.99

**Victoria Secret (2 productos)**
- Very Sexy Now - $59.99
- Amber Romance - $54.99

**Yara (2 productos)**
- Essence - $69.99
- Royal Yara - $79.99

## Cómo Usar

### Desde Cualquier Página
1. Haz clic en un botón "Agregar al Carrito"
2. Verás una notificación confirmando la acción
3. El contador en el header se actualiza automáticamente
4. Haz clic en el icono del carrito para ver una vista previa

### Ver el Carrito Completo
- Haz clic en el icono del carrito en el header, o
- Navega directamente a `carrito.html`, o
- Haz clic en el botón "Ver Carrito" en las páginas de marcas

### Modificar el Carrito
- **Aumentar cantidad:** Botón + o cambiar el número directamente
- **Disminuir cantidad:** Botón - o cambiar el número
- **Eliminar producto:** Botón "Eliminar" en rojo
- Los cambios se guardan automáticamente

### Proceder al Pago
1. Revisa el resumen del pedido
2. Haz clic en "Proceder al Pago"
3. Se mostrará el total y se vaciará el carrito
4. *(En un sitio real, aquí se integraría un procesador de pagos)*

## Cambios Realizados en Archivos Existentes

### HTML Files Updated
- **index.html** - Agregado sección de productos destacados con botones de carrito
- **dior.html** - Agregado carrito en header y productos con botones
- **chanel.html** - Agregado carrito en header y productos con botones
- **victoria.html** - Agregado carrito en header y productos con botones
- **yara.html** - Agregado carrito en header y productos con botones

### CSS - styles.css Updated
Se agregaron los siguientes estilos:
- Sección de productos (`.products-section`, `.products-grid`, `.product-card`)
- Modal del carrito (`.modal`, `.cart-modal-content`)
- Página completa del carrito (`.cart-items-full`, `.cart-summary-full`)
- Notificaciones (`#notification`)
- Respuesividad para dispositivos móviles

## Estructura del Carrito en JavaScript

```javascript
class ShoppingCart {
  constructor() // Inicializa el carrito
  addToCart(productId, quantity) // Agregar producto
  removeFromCart(productId) // Eliminar producto
  updateQuantity(productId, quantity) // Actualizar cantidad
  getTotal() // Obtener total
  updateCartCount() // Actualizar contador en header
  openCartModal() // Abrir modal del carrito
  checkout() // Procesar pago
}
```

## Personalización

### Agregar Nuevos Productos
Edita la propiedad `products` en `cart.js`:

```javascript
'producto-id': { 
  name: 'Nombre del Producto', 
  price: 99.99, 
  brand: 'Marca' 
}
```

Luego, agrega un botón en HTML:
```html
<button class="add-to-cart" data-product-id="producto-id">
  Agregar al Carrito
</button>
```

### Cambiar Colores
Los colores principales están en `styles.css`:
- Principal: `#5b4b8a` (morado)
- Gradiente: `#ad5cff` a `#5b4b8a`

### Integrar Sistema de Pagos Real
En la función `checkout()` de `cart.js`, reemplaza el `alert()` con tu sistema de pagos (Stripe, PayPal, MercadoPago, etc.)

## Verificación

Para ver el carrito en acción:
1. Abre `index.html` en el navegador
2. Haz clic en "Agregar al Carrito" en cualquier producto
3. Verifica que el contador en el header se actualice
4. Haz clic en el icono del carrito para ver la preview
5. Haz clic en "Ver Carrito" para ver la página completa
6. Prueba agregar/eliminar productos y cambiar cantidades
7. Recarga la página - los datos deben persistir

## Soporte

- El carrito es actualmente simulado (sin procesamiento de pagos real)
- Para integrar un sistema de pagos, necesitarás un backend
- Los datos se guardan en el navegador, no en un servidor

---

**Fecha creación:** Mayo 2024  
**Versión:** 1.0
