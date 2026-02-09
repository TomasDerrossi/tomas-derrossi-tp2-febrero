# API de Gestión de Productos

Una API REST sencilla y completa para gestionar productos. Esta aplicación permite crear, leer, actualizar y eliminar productos, además de incluir funcionalidades adicionales como la generación de archivos CSV y un sistema de autenticación básico.

## ¿Qué hace esta aplicación?

Este proyecto implementa una API para gestión de inventario de productos con las siguientes características principales:

- Operaciones CRUD completas para productos (crear, leer, actualizar, eliminar)
- Sistema de autenticación mediante API Key para operaciones sensibles
- Generación automática de archivos CSV consumiendo una API externa
- Validación de datos robusta para garantizar la integridad de la información
- Arquitectura modular y bien organizada para facilitar el mantenimiento

## Cómo levantar el proyecto

### Requisitos previos

Antes de comenzar, asegúrate de tener instalado Node.js en tu sistema. Puedes descargarlo desde [nodejs.org](https://nodejs.org/).

### Pasos para ejecutar la aplicación

1. **Clona o descarga este proyecto** en tu computadora

2. **Abre una terminal** en la carpeta del proyecto

3. **Instala las dependencias** ejecutando:
   ```bash
   npm install
   ```
   
   Este comando descargará todas las librerías necesarias para que funcione la aplicación.

4. **Configura las variables de entorno** (opcional):
   - Si tienes un archivo `.env`, puedes configurar tu propia API key
   - Si no, la aplicación usará valores por defecto que funcionan perfectamente para desarrollo

5. **Ejecuta la aplicación**:
   
   Para desarrollo (con reinicio automático cuando haces cambios):
   ```bash
   npm run dev
   ```
   
   Para producción:
   ```bash
   npm start
   ```

6. **¡Listo!** La aplicación estará corriendo en `http://localhost:3000`

### Verificar que todo funciona

Una vez que la aplicación esté corriendo, puedes:

- Abrir tu navegador y ir a `http://localhost:3000/api/v1/health` para ver si responde
- Probar `http://localhost:3000/api/v1/productos` para ver la lista de productos
- Usar las pruebas incluidas en el archivo `tests/test.endpoints.http` si tienes VS Code con la extensión REST Client

## Estructura del proyecto

La aplicación está organizada de manera clara y modular:

```
├── app.js                      # Archivo principal de la aplicación
├── package.json               # Configuración del proyecto y dependencias
├── config/
│   └── index.js               # Configuración centralizada
├── controllers/
│   └── productoController.js  # Lógica de los endpoints de productos
├── models/
│   └── producto.js            # Validación de datos de productos
├── repository/
│   └── productoRepositoryJson.js  # Manejo de datos (JSON como base de datos)
├── routes/
│   └── productoRoutes.js      # Definición de rutas de la API
├── services/
│   ├── productoService.js     # Lógica de negocio de productos
│   └── albumsService.js       # Servicio para generar CSV
├── middlewares/
│   ├── authMiddleware.js      # Autenticación
│   └── notFoundHandler.js     # Manejo de rutas no encontradas
├── database/
│   ├── database.json          # Base de datos en formato JSON
│   └── albums_15.csv          # Archivo CSV generado automáticamente
└── tests/
    └── test.endpoints.http    # Pruebas de todos los endpoints
```

## Endpoints disponibles

### Productos

- **GET** `/api/v1/productos` - Ver todos los productos
- **GET** `/api/v1/productos/:id` - Ver un producto específico
- **POST** `/api/v1/productos` - Crear un nuevo producto
- **PUT** `/api/v1/productos/:id` - Actualizar un producto (requiere autenticación)
- **DELETE** `/api/v1/productos/:id` - Eliminar un producto (requiere autenticación)
- **POST** `/api/v1/productos/:id/stock` - Incrementar stock (requiere autenticación)

### Funcionalidades adicionales

- **GET** `/api/v1/albums/csv` - Generar y descargar archivo CSV
- **GET** `/api/v1/health` - Verificar el estado de la aplicación

### Autenticación

Para los endpoints que requieren autenticación, incluye el header:
```
x-api-key: api-key
```

## Formato de los datos

Los productos tienen esta estructura:
```json
{
  "id": "identificador-único-generado-automáticamente",
  "producto": "Nombre del producto (obligatorio)",
  "stockAmount": 10,
  "fechaIngreso": "2026-02-09T10:00:00.000Z"
}
```

## Ejemplos de uso

### Crear un nuevo producto
```bash
curl -X POST http://localhost:3000/api/v1/productos \
  -H "Content-Type: application/json" \
  -d '{"producto": "Laptop", "stockAmount": 5}'
```

### Ver todos los productos
```bash
curl http://localhost:3000/api/v1/productos
```

### Actualizar un producto
```bash
curl -X PUT http://localhost:3000/api/v1/productos/1 \
  -H "Content-Type: application/json" \
  -H "x-api-key: mi-api-key-secreta-123" \
  -d '{"producto": "Laptop Gaming", "stockAmount": 8}'
```

## Tecnologías utilizadas

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **Joi** - Validación de datos
- **Axios** - Cliente HTTP para consumir APIs externas
- **UUID** - Generación de identificadores únicos
- **Nodemon** - Desarrollo con reinicio automático
