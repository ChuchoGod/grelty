# FashionCloud - Sistema de E-commerce

Aplicación web completa para gestión de tienda de moda en línea, desarrollada según las especificaciones del proyecto.

## 🎯 Características

### Módulos Implementados

1. **Sistema de Autenticación (Login)**
   - Inicio de sesión con correo y contraseña
   - Validación de credenciales
   - Persistencia de sesión con localStorage
   - Opción de recordar usuario

2. **Menú Principal (Dashboard)**
   - Navegación visual con tarjetas de módulos
   - Acceso rápido a todas las funcionalidades
   - Indicador de items en el carrito

3. **Catálogo de Productos**
   - Visualización de productos con categorías
   - Sistema de búsqueda en tiempo real
   - Filtros por categoría (Todos, Ropa, Zapatos, Accesorios)
   - Agregar productos al carrito

4. **Carrito de Compras**
   - Visualización de items seleccionados
   - Control de cantidad de productos
   - Cálculo automático de subtotal, envío y total
   - Eliminar productos del carrito
   - Proceso de checkout

5. **Seguimiento de Pedidos**
   - Listado de todos los pedidos realizados
   - Estados: Preparando, En Camino, Entregado
   - Filtros por estado de pedido
   - Detalles de cada orden

6. **Perfil de Usuario**
   - Información personal
   - Dirección de envío
   - Cambio de contraseña
   - Estadísticas de compras

## 🚀 Cómo Usar

### Opción 1: Abrir directamente en el navegador

1. Abre el archivo `index.html` en tu navegador web
2. Usa cualquier correo y contraseña para iniciar sesión
3. Navega por los diferentes módulos

### Opción 2: Servidor local

Puedes usar un servidor local para mejor experiencia:

```bash
# Con Python 3
python -m http.server 8000

# Con Node.js (http-server)
npx http-server

# Con PHP
php -S localhost:8000
```

Luego abre en tu navegador: `http://localhost:8000`

## 📁 Estructura de Archivos

```
grelty/
│
├── index.html          # Página de login
├── menu.html           # Menú principal / Dashboard
├── catalogo.html       # Catálogo de productos
├── carrito.html        # Carrito de compras
├── seguimiento.html    # Seguimiento de pedidos
├── perfil.html         # Perfil de usuario
├── styles.css          # Estilos CSS
├── app.js              # Lógica JavaScript
└── README.md           # Este archivo
```

## 💾 Almacenamiento de Datos

La aplicación utiliza `localStorage` para persistir:
- Sesión del usuario actual
- Items del carrito de compras
- Preferencias del usuario

## 🎨 Diseño

- **Colores principales**: Gradiente púrpura (#667eea - #764ba2)
- **Diseño responsivo**: Compatible con dispositivos móviles y escritorio
- **Framework**: CSS puro con Flexbox y Grid
- **Iconos**: Emojis nativos para máxima compatibilidad

## 🔧 Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Estilos modernos con variables CSS
- **JavaScript (ES6+)**: Funcionalidad interactiva
- **LocalStorage**: Persistencia de datos

## 📋 Modelo de Dominio Implementado

Según el esquema del proyecto:

- ✅ **Usuario**: Gestión de sesión y perfil
- ✅ **Sesión**: Sistema de login con tokens simulados
- ✅ **Catálogo**: Productos con id, nombre, precio
- ✅ **Tarea**: Comprar, seguimiento, perfil
- ✅ **Carrito**: Items, subtotal, total
- ✅ **Pedido**: Estados (preparando, en camino, entregado)

## 🎯 Casos de Uso Implementados

1. ✅ **Iniciar sesión**: Login con validación
2. ✅ **Menú de funciones**: Dashboard con módulos
3. ✅ **Tareas principales**: Ejecutar compra, seguimiento, perfil
4. ✅ **Gestión de productos**: Ver catálogo y agregar al carrito
5. ✅ **Proceso de compra**: Carrito y checkout
6. ✅ **Seguimiento**: Ver estado de pedidos

## 📱 Responsive Design

La aplicación se adapta automáticamente a:
- 📱 Móviles (< 768px)
- 💻 Tablets (768px - 1024px)
- 🖥️ Escritorio (> 1024px)

## 🔐 Credenciales de Prueba

Puedes usar cualquier correo y contraseña para probar la aplicación.

Ejemplo:
- **Email**: usuario@fashioncloud.com
- **Contraseña**: cualquier_contraseña

## 🛠️ Personalización

### Agregar más productos

Edita el array `products` en `app.js`:

```javascript
products.push({
    id: 13,
    name: "Nuevo Producto",
    category: "ropa",
    price: 99.99,
    icon: "👕"
});
```

### Cambiar colores

Modifica las variables CSS en `styles.css`:

```css
:root {
    --primary-color: #tu-color;
    --secondary-color: #tu-color;
}
```

## 📝 Notas

- Los datos se almacenan localmente en el navegador
- Al limpiar el caché del navegador se perderán los datos
- La aplicación es totalmente funcional sin necesidad de backend

## 🎉 ¡Listo para usar!

Abre `index.html` y comienza a explorar FashionCloud.

---

Desarrollado según el esquema del proyecto FashionCloud
