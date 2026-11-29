# Guía del frontend de FinZen

El frontend usa React, TypeScript y Vite. Su responsabilidad es que las operaciones de FinZen puedan realizarse desde el navegador, incluido el celular.

| Ruta | Responsabilidad |
| --- | --- |
| `src/app/` | Arranque, navegación y configuración común del cliente HTTP. |
| `src/features/` | Ubicación prevista para los componentes, peticiones, tipos y pruebas de cada funcionalidad. |
| `Dockerfile` | Compilación de React en una etapa Node y publicación de los archivos estáticos con Nginx. La imagen se construye con el contexto de este repositorio. |

## Integración con la API

- En el entorno integrado, el navegador envía las solicitudes a rutas relativas bajo `/api/`. Nginx las reenvía al backend del mismo origen.
- El cliente usa la sesión del navegador, incorpora el token CSRF en las operaciones de escritura y presenta los errores según el contrato HTTP compartido en `FinZen/docs/`.
- Los importes decimales se envían como cadenas. La interfaz conserva los datos del formulario ante un fallo y reutiliza la clave de idempotencia en los reintentos de una misma operación cuando el contrato la contempla.
- Los cambios que requieran una versión mínima de la API deben identificarla y coordinar el orden de publicación.

## Verificación y publicación

Las pruebas deben cubrir los formularios y sus estados de carga, error y confirmación, además de los flujos y la navegación en pantallas móviles. Los flujos integrados comprueban que los cambios persisten después de recargar. La publicación genera una imagen identificada por versión y digest tras superar las pruebas.

## Desarrollo local

Desde este repositorio con Node.js 24 y npm, ejecuta `npm ci`, seguido de `npm run dev`. Vite muestra la dirección de desarrollo y reenvía `/api/` al entorno integrado en `http://127.0.0.1:8080`. Si Compose usa otro puerto, inicia Vite con `FINZEN_API_ORIGIN` apuntando al origen correspondiente.

`npm run typecheck` comprueba los tipos y `npm run build` valida los tipos y genera los archivos estáticos en `dist/`. `docker build -t finzen-frontend .` empaqueta esos archivos con Nginx. Las instrucciones del entorno integrado se mantienen en `FinZen/docs/entorno-local.md`.
