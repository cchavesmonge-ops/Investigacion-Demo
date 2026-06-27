import { useElapsedTime } from './useElapsedTime'

/**
 * VehicleCard — Componente "hijo" / de presentación.
 *
 * No tiene estado propio relevante para el negocio: solo RECIBE datos
 * desde el padre a través de "props" (las propiedades que ves entre
 * llaves abajo) y los muestra. Esto es "composición": el padre decide
 * QUÉ datos existen, el hijo decide CÓMO se ven.
 *
 * Props recibidas:
 *   - vehicle: { id, modelo, servicio, startTimestamp }
 *   - onFinish: función que el padre pasa para que el hijo
 *     pueda "avisarle" cuando el usuario termina el lavado
 *     (los datos siempre fluyen padre→hijo, pero los EVENTOS
 *     fluyen hijo→padre llamando a una función recibida por props)
 */
function VehicleCard({ vehicle, onFinish }) {
  // Cada tarjeta usa el hook personalizado de forma independiente.
  const elapsed = useElapsedTime(vehicle.startTimestamp)

  const minutos = Math.floor(elapsed / 60)
  const segundos = elapsed % 60

  return (
    <article className="vehicle-card">
      <div className="vehicle-card__header">
        <span className="vehicle-card__plate">{vehicle.modelo}</span>
        <span className="vehicle-card__service">{vehicle.servicio}</span>
      </div>

      <p className="vehicle-card__timer">
        {String(minutos).padStart(2, '0')}:{String(segundos).padStart(2, '0')}
      </p>

      <button
        className="vehicle-card__btn"
        onClick={() => onFinish(vehicle.id)}
      >
        Marcar como entregado
      </button>
    </article>
  )
}

export default VehicleCard
