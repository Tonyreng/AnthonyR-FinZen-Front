---
name: Neo-Fintech Precision
colors:
  surface: '#0b1326'
  surface-dim: '#0b1326'
  surface-bright: '#31394d'
  surface-container-lowest: '#060e20'
  surface-container-low: '#131b2e'
  surface-container: '#171f33'
  surface-container-high: '#222a3d'
  surface-container-highest: '#2d3449'
  on-surface: '#dae2fd'
  on-surface-variant: '#bcc9cd'
  inverse-surface: '#dae2fd'
  inverse-on-surface: '#283044'
  outline: '#869397'
  outline-variant: '#3d494c'
  surface-tint: '#4cd7f6'
  primary: '#4cd7f6'
  on-primary: '#003640'
  primary-container: '#06b6d4'
  on-primary-container: '#00424f'
  inverse-primary: '#00687a'
  secondary: '#4edea3'
  on-secondary: '#003824'
  secondary-container: '#00a572'
  on-secondary-container: '#00311f'
  tertiary: '#c0c1ff'
  on-tertiary: '#1000a9'
  tertiary-container: '#9a9dff'
  on-tertiary-container: '#211cb4'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#acedff'
  primary-fixed-dim: '#4cd7f6'
  on-primary-fixed: '#001f26'
  on-primary-fixed-variant: '#004e5c'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#e1e0ff'
  tertiary-fixed-dim: '#c0c1ff'
  on-tertiary-fixed: '#07006c'
  on-tertiary-fixed-variant: '#2f2ebe'
  background: '#0b1326'
  on-background: '#dae2fd'
  surface-variant: '#2d3449'
typography:
  display:
    fontFamily: Inter
    fontSize: 3.5rem
    fontWeight: '600'
    lineHeight: 4rem
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Inter
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 2.25rem
    fontWeight: '600'
    lineHeight: 2.75rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: '600'
    lineHeight: 2.25rem
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 1.5rem
    fontWeight: '500'
    lineHeight: 2rem
    letterSpacing: -0.015em
  headline-sm:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: '500'
    lineHeight: 1.75rem
    letterSpacing: -0.01em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.75rem
    letterSpacing: -0.005em
  body-md:
    fontFamily: Inter
    fontSize: 0.9375rem
    fontWeight: '400'
    lineHeight: 1.5rem
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 0.8125rem
    fontWeight: '400'
    lineHeight: 1.25rem
    letterSpacing: 0.01em
  metric-display:
    fontFamily: JetBrains Mono
    fontSize: 2.5rem
    fontWeight: '500'
    lineHeight: 3rem
    letterSpacing: -0.03em
  metric-display-mobile:
    fontFamily: JetBrains Mono
    fontSize: 1.75rem
    fontWeight: '500'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  metric-md:
    fontFamily: JetBrains Mono
    fontSize: 1.25rem
    fontWeight: '500'
    lineHeight: 1.75rem
    letterSpacing: -0.01em
  metric-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.25rem
    letterSpacing: 0em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 0.75rem
    fontWeight: '500'
    lineHeight: 1rem
    letterSpacing: 0.06em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 0.6875rem
    fontWeight: '500'
    lineHeight: 0.875rem
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

# Sistema de diseño de FinZen

Neo-Fintech Precision define el lenguaje visual del frontend de FinZen. Combina una interfaz oscura y sobria con tipografía precisa y acentos luminosos que ayudan a leer saldos, recorrer movimientos y detectar qué requiere atención. El [alcance del producto](../../docs/alcance.md) define qué funcionalidades se implementan.

## Marca y color

- **Lienzo y superficies.** Usa `surface` para el fondo, `surface-container` para tarjetas y `surface-container-high` para superficies elevadas. Usa `outline-variant` para divisores discretos y `outline` cuando el límite de un control necesite mayor contraste.
- **Acción y navegación.** Usa `primary` con `on-primary` para la acción principal. El cian también identifica foco, selección y navegación activa.
- **Datos financieros.** Usa `secondary` para ingresos o variaciones favorables. Los gastos usan `on-surface`, con signo o etiqueta que identifique el movimiento. Reserva el carmesí `#F43F5E` para señalar variaciones desfavorables y usa un signo o texto junto al color. El índigo `tertiary` distingue categorías o series de datos cuando sea necesario.
- **Errores.** Usa `error` para el mensaje y `error-container` con `on-error-container` para bloques de error. Distingue los errores de interfaz de las variaciones financieras.

El bloque YAML fija los valores de los tokens. Cuando la descripción original proponía otro valor para la misma función, prevalecen los tokens. Usa las variantes `on-*` sobre su superficie correspondiente y verifica el contraste cuando apliques transparencia, degradados o colores sobre un fondo distinto.

## Tipografía

- **Inter** para encabezados, texto, instrucciones y controles. Usa las variantes `display-mobile` y `headline-lg-mobile` en pantallas pequeñas según el papel del texto.
- **JetBrains Mono** para importes, saldos, fechas de movimientos y porcentajes. Usa `font-variant-numeric: tabular-nums` y alinea a la derecha los importes comparables de una misma columna. Usa `metric-display` para el saldo principal y `metric-display-mobile` en móvil. En tarjetas y listas, usa `metric-md` o `metric-sm`.
- Usa `label-md` y `label-sm` para etiquetas breves. Reserva las mayúsculas para etiquetas cortas. Presenta importes y fechas de acuerdo con el idioma y la divisa aplicables.

## Retícula y espaciado

| Pantalla | Ancho | Columnas | Canal | Margen lateral |
| --- | --- | ---: | ---: | ---: |
| Móvil | Menos de 768 px | 4 | 1 rem | 1 rem |
| Tableta | Desde 768 px hasta menos de 1024 px | 8 | 1.25 rem | 2 rem |
| Escritorio | Desde 1024 px | 12 | 1.5 rem | 3 rem |

Centra el contenedor con un ancho máximo de 1440 px. En escritorio, usa una división 8:4 para dar prioridad a la vista principal junto a un panel contextual, o 4:4:4 para tarjetas de igual peso. En tableta, usa dos paneles de 4 columnas cuando el contenido quepa con claridad, o apílalos. En móvil, apila los indicadores y prioriza el importe, la cuenta o categoría y la fecha en los movimientos. Usa `space-lg` como relleno de tarjetas y `space-sm` o `space-md` para separar elementos de listas.

## Superficies y formas

| Nivel | Aplicación | Tratamiento |
| --- | --- | --- |
| 0 | Fondo de la aplicación | `surface` sólido. |
| 1 | Tarjetas y módulos | `surface-container` con borde de 1 px en `outline-variant`. |
| 2 | Tarjetas interactivas | `surface-container` al 80 % con desenfoque de 12 px donde ayude a distinguir planos. En interacción, borde cian o verde al 35 % y halo discreto. |
| 3 | Diálogos, paneles laterales y desplegables | `surface-container-high` al 92 % con desenfoque de 16 px y una línea superior fina en degradado de `primary` a `tertiary`. |

Usa el cambio de tono para distinguir niveles. Limita los halos a estados interactivos y puntos de datos activos. Mantén un fondo sólido de respaldo para las superficies translúcidas.

Usa el radio `DEFAULT` de 8 px en tarjetas, diálogos, botones y campos. Usa `lg` de 16 px en agrupaciones y contenedores principales. Aplica `full` a etiquetas, estados y filtros tipo píldora.

## Componentes

| Componente | Aplicación |
| --- | --- |
| Botón principal | Fondo `primary`, texto `on-primary` en Inter de peso 500 y halo cian discreto al pasar el puntero. |
| Botón secundario | Fondo `surface-container`, borde `outline-variant` y texto `on-surface`. En interacción, destaca el contorno con `primary`. |
| Tarjeta de métricas | Ordena etiqueta, importe y significado. Muestra una variación junto al importe cuando exista un período de comparación. Usa signo y texto además del color. |
| Campos de formulario | Usa fondo `surface-container-lowest`, etiqueta visible y borde perceptible. Señala el foco con `primary`. Usa JetBrains Mono para importes y presenta el mensaje de error junto al campo correspondiente. |
| Etiquetas y filtros | Usa píldoras compactas para estados informativos y un área interactiva suficiente para los filtros. Distingue la selección con contorno cian, texto de alto contraste y un estado que puedan anunciar las tecnologías de asistencia. |
| Casillas e interruptores | Usa un límite visible en reposo y una marca o posición que indique la selección. Mantén visible el foco al navegar por teclado. |
| Tablas y listas de movimientos | Separa las filas con líneas finas y alinea los importes por columna. Diferencia ingresos, gastos y transferencias mediante etiquetas y signos adecuados. Usa un fondo tenue al pasar el puntero o al enfocar una fila interactiva. |
| Gráficos | Asocia cada serie o categoría con etiquetas o leyendas. Usa los halos con moderación para señalar un punto activo. Presenta el total y el desglose de gastos de forma legible también como texto o lista. |

## Verificación visual

Revisa cada cambio visual en escritorio y móvil sobre la aplicación servida. Registra los tamaños, el recorrido y el resultado esperado según las [políticas del frontend](politicas.md). Comprueba que el foco sea visible, que los estados se distingan mediante texto o iconos además del color y que los importes sigan legibles al cambiar de tamaño de pantalla.
