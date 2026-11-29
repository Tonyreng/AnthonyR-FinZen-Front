# Políticas del frontend

- Mantén la spec en `docs/specs/` cuando el frontend sea dueño. Incluye el público, los permisos, el flujo, los estados visibles y el contrato que consume. El OpenAPI del backend se consulta en `FinZen/finzen-backend/docs/openapi.yaml`.
- Usa el lockfile de pnpm y el runner `./scripts/verify.sh`. Los flujos con la API se validan con el navegador sobre el frontend servido por Nginx.
- En cambios visuales, comprueba escritorio y un tamaño móvil. El recorrido debe indicar entorno, actor, datos, pantalla, pasos y resultado esperado. Usa datos de la ejecución descartable en verificaciones automatizadas.
- El desarrollador realiza las escrituras en Git. El líder técnico acepta el resultado en navegador y registra la evidencia en la spec antes de moverla a `implemented`.
