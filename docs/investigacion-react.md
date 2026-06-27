# Investigación técnica — React

**Curso:** ISW-521 · Programación en Ambiente Web I
**Tema:** React
**Estudiante:** César Darío Chaves Monge

---

## 1. ¿Qué es y qué problema concreto resuelve?

React es una **librería de JavaScript** (no un framework completo como Angular)
creada por Meta en 2013, enfocada en un solo trabajo: construir interfaces de
usuario de forma **declarativa** mediante **componentes**.

El problema concreto que resuelve es la sincronización entre **datos que
cambian** y la interfaz que los muestra. Sin una librería como React, cada vez
que un dato cambia (un contador, una lista, el estado de un formulario) el
desarrollador debe localizar manualmente los nodos del DOM afectados
(`document.querySelector`, `.innerHTML`, `.classList`) y actualizarlos uno por
uno. A medida que la aplicación crece, este enfoque se vuelve frágil: es fácil
olvidar actualizar un nodo, o actualizar el mismo dato en dos lugares de forma
inconsistente.

React invierte el problema: el desarrollador describe **cómo debería verse la
interfaz dado un estado determinado**, y la librería se encarga de calcular qué
cambió y aplicar solo esas diferencias al DOM real.

---

## 2. ¿Cómo funciona internamente?

### 2.1 Componentes como funciones puras de su estado

Un componente de React es, en esencia, una función de JavaScript que recibe
datos de entrada (`props` y `estado`) y devuelve una descripción de la interfaz
en JSX (una sintaxis que mezcla HTML con JavaScript).

```jsx
function Saludo({ nombre }) {
  return <h1>Hola, {nombre}</h1>
}
```

Cada vez que cambian las `props` o el `estado` de un componente, React vuelve a
ejecutar esa función para obtener la nueva descripción de la interfaz.

### 2.2 Virtual DOM y reconciliación

Volver a ejecutar la función no significa volver a tocar el DOM real
directamente — sería tan costoso como el problema original. En su lugar, React
sigue un ciclo de cuatro pasos:

1. **Cambia el estado** — se llama a `setState` (o al `setter` que devuelve
   `useState`).
2. **Render virtual** — React ejecuta de nuevo la función del componente y
   construye un nuevo árbol de objetos JavaScript en memoria (el "Virtual
   DOM"), *no* HTML real todavía.
3. **Diffing** — compara ese árbol nuevo contra el árbol anterior y calcula la
   diferencia mínima entre ambos. Este proceso se llama **reconciliación**.
4. **Commit al DOM** — aplica al DOM real *únicamente* los cambios calculados
   en el paso anterior.

La ganancia de rendimiento no viene de que el Virtual DOM sea "mágico", sino de
que evita la operación más costosa en un navegador: repintar y recalcular el
layout de nodos que en realidad no cambiaron.

### 2.3 Hooks: useState y useEffect

Desde React 16.8 (2019), los componentes de función pueden tener estado y
efectos secundarios mediante **hooks**:

- `useState` — declara una variable de estado y una función para actualizarla.
  Cada llamada a esa función dispara el ciclo de render descrito arriba.
- `useEffect` — sincroniza el componente con algo **externo** a React: un
  temporizador (`setInterval`), una petición HTTP, una suscripción a un evento
  del navegador. Recibe una función de "limpieza" que React ejecuta
  automáticamente cuando el componente se desmonta, evitando fugas de memoria.

También es posible combinar hooks nativos dentro de una función propia — un
**hook personalizado** — para reutilizar lógica con estado entre varios
componentes sin duplicar código (ver `useElapsedTime.js` en el repositorio de
la demo).

---

## 3. ¿Cuándo conviene usarlo y cuándo no?

### Escenarios donde React es la herramienta correcta
- Dashboards o paneles con datos que cambian constantemente y de forma
  interdependiente (el ejemplo de esta demo: una cola de vehículos en un
  autolavado).
- Aplicaciones de una sola página (SPA) con navegación interna compleja.
- Interfaces con mucho estado compartido entre múltiples componentes
  (carritos de compra, formularios de varios pasos, editores en tiempo real).
- Equipos grandes que necesitan reutilizar componentes de UI entre distintos
  proyectos o productos.

### Escenarios donde React es la herramienta equivocada
- Sitios mayormente estáticos de contenido (landing pages simples, blogs
  institucionales): HTML, CSS y JavaScript nativo son más livianos, cargan más
  rápido y son más sencillos de indexar por buscadores sin configuración
  adicional. Es justamente el caso del sitio de Multiservicios VH desarrollado
  en el Laboratorio #1 de este curso: una landing page de contenido
  prácticamente fijo, donde añadir React habría sido sobre-ingeniería.
- Proyectos pequeños de un solo desarrollador donde configurar un *build tool*
  (Vite, Webpack) no se justifica frente al beneficio obtenido.
- Cuando el posicionamiento en buscadores (SEO) es crítico y no se quiere
  asumir la complejidad adicional de un framework de *Server-Side Rendering*
  como Next.js.
- Widgets muy simples (un acordeón, un menú desplegable) donde JavaScript
  nativo resuelve el problema en pocas líneas sin necesidad de un sistema de
  componentes completo.

---

## 4. Comparativa con la alternativa más directa: Vue

| Aspecto | React | Vue |
|---|---|---|
| Sintaxis de plantillas | JSX (JavaScript con HTML embebido) | Plantillas HTML extendidas con directivas (`v-if`, `v-for`) |
| Detección de cambios | Manual y explícita: hay que llamar `useState`/`setState` para notificar un cambio | Reactividad automática mediante *Proxies* de JavaScript: el framework detecta el cambio solo |
| Curva de aprendizaje | Más pronunciada al inicio (JSX, hooks, decisiones de arquitectura) | Más suave; las plantillas se sienten cercanas a HTML/CSS tradicional |
| Quién lo mantiene | Meta + comunidad open-source | Comunidad independiente, liderada originalmente por Evan You |
| Adopción en la industria | Líder sostenido en encuestas como State of JS y en volumen de ofertas laborales | Fuerte adopción en Asia y en proyectos de tamaño medio; en crecimiento global |

Ambos usan internamente un Virtual DOM y el mismo ciclo de
render-diff-reconciliación-commit descrito en la sección 2.2. La diferencia
filosófica de fondo es: **React es explícito** (el desarrollador decide cuándo
notificar un cambio de estado), mientras que **Vue es implícito/reactivo** (el
framework detecta automáticamente cuándo algo cambió, sin que el desarrollador
tenga que llamar a una función para avisarlo).

---

## 5. Ecosistema actual

> Las cifras exactas (versión estable más reciente, posición en rankings,
> volumen de descargas semanales en npm) deben verificarse el día de la
> presentación contra fuentes en vivo como [npmtrends.com](https://npmtrends.com)
> y la encuesta anual [State of JS](https://stateofjs.com), ya que son datos
> que cambian con el tiempo y el enunciado exige fuentes verificables y
> actualizadas, no una cifra fija congelada en este documento.

En términos generales y sostenidos en el tiempo:
- React se mantiene como una de las librerías de interfaz de usuario con mayor
  volumen de descargas semanales en npm, de forma consistente frente a
  alternativas como Vue o Svelte.
- Aparece de forma recurrente entre las librerías con mayor retención y
  satisfacción declarada por desarrolladores que ya la usan en encuestas como
  State of JS.
- Su ecosistema se extendió más allá del navegador: **Next.js** añade
  renderizado en el servidor y generación de sitios estáticos sobre React, y
  **React Native** permite reutilizar buena parte del conocimiento de React
  para construir aplicaciones móviles nativas.

---

## 6. Fuentes y referencias para profundizar

- Documentación oficial: [react.dev](https://react.dev)
- Comparativa de adopción: [npmtrends.com](https://npmtrends.com)
- Encuesta de la comunidad: [stateofjs.com](https://stateofjs.com)
- Repositorio de la demo de esta investigación (código fuente y commits):
  carpeta `react-demo/` entregada junto a este documento.
