import { useState } from 'react'
import VehicleCard from './VehicleCard.jsx'

// Datos de ejemplo. En una app real vendrían de una API o de localStorage,
// pero para la demo basta con un arreglo fijo en memoria.
const VEHICULOS_INICIALES = [
  { id: 1, modelo: 'Subaru WRX',  servicio: 'Lavado Full',   startTimestamp: Date.now() - 95_000 },
  { id: 2, modelo: 'Toyota Yaris', servicio: 'Lavado Flash',  startTimestamp: Date.now() - 30_000 },
  { id: 3, modelo: 'Hyundai Tucson', servicio: 'Encerado',    startTimestamp: Date.now() - 200_000 },
]

/**
 * App — Componente "padre" / contenedor.
 *
 * Aquí vive el ÚNICO estado real de la demo: la lista de vehículos
 * en cola. React vuelve a ejecutar este componente (y solo las partes
 * de la interfaz que cambiaron) cada vez que `vehiculos` cambia.
 *
 * Esto es el concepto de Virtual DOM en la práctica: cuando llamamos
 * setVehiculos(), React NO borra y vuelve a construir todo el HTML.
 * En su lugar:
 *   1. Genera una nueva versión "virtual" (en memoria) del árbol de UI.
 *   2. La compara (diffing) contra la versión anterior.
 *   3. Aplica al DOM real solo las diferencias mínimas necesarias.
 *
 * Por eso, al "marcar como entregado" un vehículo, React solo elimina
 * ESA tarjeta del DOM real — no repinta toda la pantalla.
 */
function App() {
  const [vehiculos, setVehiculos] = useState(VEHICULOS_INICIALES)

  // Evento que sube desde VehicleCard (hijo) hacia App (padre).
  function handleFinish(id) {
    setVehiculos((listaActual) =>
      listaActual.filter((v) => v.id !== id)
    )
  }

  // ← Punto de modificación en vivo: agregar un nuevo vehículo a la cola
  function handleAddVehicle() {
    const nuevo = {
      id: Date.now(),
      modelo: 'Vehículo nuevo',
      servicio: 'Detallado',
      startTimestamp: Date.now(),
    }
    setVehiculos((listaActual) => [...listaActual, nuevo])
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1>Multiservicios VH — Cola de Lavado</h1>
        <button className="app__add-btn" onClick={handleAddVehicle}>
          + Agregar vehículo
        </button>
      </header>

      <section className="vehicle-list">
        {/* .map() es la forma estándar de renderizar listas en React.
            La prop "key" es obligatoria: le da a React un identificador
            estable por elemento, para que el diffing del Virtual DOM
            sepa exactamente qué tarjeta es cuál entre renders. */}
        {vehiculos.map((vehicle) => (
          <VehicleCard
            key={vehicle.id}
            vehicle={vehicle}
            onFinish={handleFinish}
          />
        ))}

        {vehiculos.length === 0 && (
          <p className="vehicle-list__empty">No hay vehículos en cola</p>
        )}
      </section>
    </div>
  )
}

export default App
