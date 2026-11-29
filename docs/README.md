# Guía del frontend de FinZen

El frontend usa React, TypeScript y Vite. Su responsabilidad es que las operaciones de FinZen puedan realizarse desde el navegador, incluido el celular.

Consulta el [sistema de diseño](design.md) para los tokens visuales, la retícula y las reglas de los componentes.

| Ruta | Responsabilidad |
| --- | --- |
| `src/app/` | Punto de entrada, página inicial y comprobación de disponibilidad de la API. |
| `src/features/` | Ubicación prevista para los componentes, peticiones, tipos y pruebas de cada funcionalidad. |
| `tests/` | Recorridos de Playwright sobre el artefacto servido. |
| `Dockerfile` | Compilación de React en una etapa Node y publicación de los archivos estáticos con Nginx. La imagen se construye con el contexto de este repositorio. |

## Integración con la API

- En el entorno integrado, el navegador envía las solicitudes a rutas relativas bajo `/api/`. Nginx las reenvía al backend del mismo origen.
- La página inicial consulta `GET /api/actuator/health/readiness` y muestra si la API está disponible.
- Los flujos financieros incorporarán la sesión del navegador, el token CSRF para escrituras, los errores definidos por el contrato y el envío de importes decimales como cadenas. Los formularios conservarán sus datos ante un fallo y reutilizarán la clave de idempotencia cuando el contrato la contemple.
- Los cambios que requieran una versión mínima de la API deben identificarla y coordinar el orden de publicación.

## Verificación y publicación

Las comprobaciones actuales cubren los tipos de TypeScript, la compilación y la respuesta de la API desde la página inicial. A medida que se incorporen las funcionalidades, las pruebas cubrirán formularios, navegación móvil y persistencia después de recargar. La publicación generará una imagen identificada por versión y digest tras superar las pruebas.

## Desarrollo local

Usa Node.js 26.13.1 y pnpm 12.23.0. Si usas nvm, ejecuta `nvm install` y `nvm use` desde este repositorio para activar la versión indicada en `.nvmrc`. El campo `packageManager` en `package.json` fija la versión de pnpm y `pnpm-lock.yaml` fija las dependencias. [Instalación de pnpm](https://pnpm.io/installation)

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Vite muestra la dirección de desarrollo y reenvía `/api/` al entorno integrado en `http://127.0.0.1:8080`. Si Compose usa otro puerto, inicia Vite con `FINZEN_API_ORIGIN` apuntando al origen correspondiente.

`pnpm typecheck` comprueba los tipos y `pnpm build` valida los tipos y genera los archivos estáticos en `dist/`. `docker build -t finzen-frontend .` empaqueta esos archivos con Nginx. Las instrucciones del entorno integrado se mantienen en `FinZen/docs/entorno-local.md`.

## Harness y specs

`./scripts/verify.sh` compila con el lockfile en Docker. Desde el workspace, `finzen-backend/scripts/verify.sh --smoke` comprueba la disponibilidad en Chromium de escritorio y móvil. Consulta las [políticas del repositorio](politicas.md) y la guía SDD en `FinZen/docs/sdd.md`.
