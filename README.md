# React — Investigación con Demostración Técnica en Vivo

**Curso:** ISW-521 · Programación en Ambiente Web I
**Tema asignado:** React
**Estudiante:** César Darío Chaves Monge
**Modalidad:** Individual

---

## Descripción técnica breve

[React](https://react.dev) es una librería de JavaScript para construir interfaces
de usuario mediante **componentes**: piezas de UI reutilizables que reciben datos
(`props`), pueden tener memoria propia (`estado`), y se combinan entre sí para
formar pantallas completas.

Su característica distintiva es el **Virtual DOM**: en vez de manipular el DOM
real del navegador directamente (operación costosa), React mantiene una
representación en memoria de la interfaz, calcula las diferencias mínimas entre
el estado anterior y el nuevo (*diffing/reconciliación*), y aplica solo esos
cambios puntuales al DOM real.

Esta demo es un **dashboard de cola de lavado** para Multiservicios VH que
ilustra los cuatro pilares prácticos de React:

| Concepto | Dónde se ve en el código |
|---|---|
| Componentes y composición | `App.jsx` (padre) renderiza varias `VehicleCard.jsx` (hijos) |
| Props | `App` le pasa `vehicle` y `onFinish` a cada `VehicleCard` |
| Estado (`useState`) | La lista de vehículos en cola vive en `App.jsx` |
| Efectos (`useEffect`) | El cronómetro de cada tarjeta sincroniza un `setInterval` con React |
| Hook personalizado | `useElapsedTime.js` encapsula la lógica del cronómetro |
| Virtual DOM en acción | Al "entregar" un vehículo, React solo elimina esa tarjeta del DOM, sin repintar toda la lista |

---

## Instalación y ejecución

### Requisitos previos
- [Node.js](https://nodejs.org) versión 18 o superior
- npm (se instala junto con Node.js)

### Pasos

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd react-demo

# 2. Instalar dependencias
npm install

# 3. Levantar el servidor de desarrollo
npm run dev
```

Luego abrir en el navegador la URL que indique la terminal
(normalmente `http://localhost:5173`).

### Otros comandos disponibles

```bash
npm run build    # genera la versión de producción en /dist
npm run preview  # sirve esa versión de producción localmente
```

---

## Estructura del proyecto

```
react-demo/
├── index.html              # punto de entrada HTML
├── vite.config.js          # configuración del bundler
├── package.json
└── src/
    ├── main.jsx             # monta la app de React en el DOM
    ├── App.jsx              # componente padre — maneja el estado
    ├── VehicleCard.jsx      # componente hijo — recibe props
    ├── useElapsedTime.js    # hook personalizado (useState + useEffect)
    └── styles.css
```

---

## Guion resumido de la presentación (20 min)

**Minutos 0–10 — Teoría**
1. ¿Qué problema resuelve React? (sincronizar UI con datos que cambian, sin manipular el DOM a mano)
2. ¿Cómo funciona internamente? Virtual DOM, reconciliación, componentes como funciones puras de sus props/estado
3. ¿Cuándo conviene y cuándo no? SPAs interactivas y dashboards vs. sitios estáticos de contenido (donde HTML+CSS simple basta)
4. Comparativa con Vue: ambos usan Virtual DOM, pero Vue usa plantillas con sintaxis HTML extendida y reactividad automática por *proxies*, mientras React usa JSX (JS puro) y requiere llamar explícitamente a `setState`/`useState` para notificar cambios
5. Ecosistema: React sigue siendo la librería de UI más usada en encuestas como State of JS, con el mayor volumen de paquetes relacionados en npm

**Minutos 10–15 — Demo en vivo**
- Mostrar el dashboard corriendo (`npm run dev`)
- Marcar un vehículo como entregado → señalar que solo esa tarjeta desaparece (Virtual DOM)
- Agregar un vehículo nuevo → mismo concepto, en sentido inverso
- Abrir `useElapsedTime.js` y explicar el hook personalizado línea por línea

**Minutos 15–20 — Q&A**
- Preparado para modificar en vivo: cambiar el intervalo del cronómetro (`useElapsedTime.js`), o agregar un campo nuevo a un vehículo (`App.jsx`)

---

## Nota sobre uso de herramientas de IA

Parte del armado inicial de este proyecto (configuración de Vite, estructura de
carpetas y redacción de comentarios explicativos) se apoyó en asistencia de IA,
conforme lo permite el enunciado de la actividad. El código fue revisado,
comprendido y puede ser explicado y modificado en vivo por el autor durante la
presentación y el Q&A.
