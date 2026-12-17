# Alsiso

Aplicación web para un negocio de señalización y seguridad industrial.

Permite consultar productos, solicitar cotizaciones y administrar el catálogo y las solicitudes recibidas.

## Tecnologías

- Backend: C# y ASP.NET Core 10.
- Arquitectura: Clean Architecture.
- Persistencia: Entity Framework Core y SQLite.
- Autenticación: ASP.NET Core Identity con cookies.
- Frontend: React y Vite.
- Notificaciones por correo: SMTP con MailKit.
- Documentación interactiva de la API: Swagger UI.

## Estructura

```text
backend/
├── Alsiso/
│   └── Alsiso.slnx
└── src/
    ├── Alsiso.Domain/
    ├── Alsiso.Application/
    ├── Alsiso.Infrastructure/
    └── Alsiso.Api/

frontend/
└── src/
    ├── Components/
    └── Services/
```

- Domain: entidades y reglas del negocio.
- Application: casos de uso y contratos.
- Infrastructure: acceso a datos, imágenes y correo.
- Api: controladores HTTP, configuración y autenticación.
- Frontend: catálogo público y panel de administración.

## Funcionalidades

### Catálogo público

- Listado y detalle de productos.
- Búsqueda, filtro por categoría y ordenamiento en el navegador.
- Imágenes de productos.
- Precios opcionales: un precio nulo indica que requiere cotización.
- Solicitud de cotización y enlace de contacto por WhatsApp.

### Administración

- Inicio y cierre de sesión.
- Creación, actualización y eliminación de productos.
- Carga y eliminación de imágenes PNG de hasta 5 MB.
- Consulta de solicitudes de cotización.
- Cambio de estado de solicitudes: nueva, contactada y cerrada.

### Notificaciones

Las solicitudes de cotización generan notificaciones por correo.

Los mensajes pendientes se almacenan en la base de datos y se procesan
en segundo plano, con reintentos si falla el envío.

## Requisitos para desarrollo

- SDK de .NET 10.
- Visual Studio con la carga de trabajo de ASP.NET y desarrollo web.
- Node.js y npm compatibles con la versión de Vite del proyecto.

## Configuración local del backend

1. Abrir `backend/Alsiso/Alsiso.slnx` en Visual Studio.
2. Establecer `Alsiso.Api` como proyecto de inicio.
3. Revisar la conexión `ConnectionStrings:Alsiso` en la configuración.
4. En `Alsiso.Api`, abrir **Administrar secretos de usuario** y configurar
   `Admin:Email` y `Admin:Password` con las credenciales locales.

La contraseña debe tener al menos 12 caracteres e incluir mayúsculas,
minúsculas, números y un carácter especial.

Antes del primer inicio, abrir la Consola del Administrador de paquetes
y aplicar las migraciones:

```powershell
Update-Database -Project Alsiso.Infrastructure -StartupProject Alsiso.Api
```

Ejecutar el perfil `http`. Las direcciones locales son:

- API: http://localhost:5063
- Swagger UI: http://localhost:5063/swagger

La aplicación crea o comprueba la cuenta administradora configurada al
iniciar en el entorno Development.

### Configuración del correo

Para enviar notificaciones, configurar estos valores mediante secretos
de usuario:

- `Email:Smtp:Host`
- `Email:Smtp:Port`
- `Email:Smtp:Username`
- `Email:Smtp:Password`
- `Email:Smtp:From`
- `Email:Smtp:To`

La conexión SMTP utiliza STARTTLS. Si el envío falla, la notificación
permanece pendiente y se reintenta.

## Iniciar el frontend

Abrir la carpeta `frontend` en VS Code y ejecutar en su terminal:

```powershell
npm install
npm run dev
```

Abrir http://localhost:5173 y mantener el backend en ejecución.

Actualmente, el cliente HTTP utiliza `http://localhost:5063` como dirección
de la API. El backend permite las solicitudes del frontend desde
`http://localhost:5173`.

## Datos y archivos locales

- SQLite guarda los datos en `alsiso.db`, según la conexión configurada.
- Los archivos de la base de datos local están excluidos de Git.
- Las migraciones se conservan en el repositorio para reproducir el esquema.
- Las imágenes se almacenan en `wwwroot/uploads/products` de la API.
- Las contraseñas y credenciales SMTP deben mantenerse fuera del repositorio.

## Próximos pasos

- Configurar las direcciones de frontend y backend por entorno.
- Mejorar la presentación y el manejo de errores.
- Incorporar búsqueda y paginación en la API.
- Añadir pruebas para los flujos principales.
- Preparar el alojamiento y las copias de seguridad de datos e imágenes.