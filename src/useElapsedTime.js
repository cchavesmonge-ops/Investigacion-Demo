import { useState, useEffect } from 'react'

/**
 * useElapsedTime — Hook personalizado.
 *
 * Un hook personalizado es simplemente una función de JavaScript que:
 *   1. Empieza con el prefijo "use" (convención que React usa para
 *      saber que puede contener otros hooks adentro).
 *   2. Llama a hooks nativos (useState, useEffect, etc.) en su interior.
 *   3. Devuelve datos o funciones que cualquier componente puede reutilizar.
 *
 * Aquí encapsulamos la lógica de "contar segundos desde que se recibió
 * un vehículo" para no repetirla en cada tarjeta del dashboard.
 *
 * @param {number} startTimestamp - momento (Date.now()) en que inició el servicio
 * @returns {number} segundos transcurridos, actualizados cada segundo
 */
export function useElapsedTime(startTimestamp) {
  const [seconds, setSeconds] = useState(
    Math.floor((Date.now() - startTimestamp) / 1000)
  )

  useEffect(() => {
    // setInterval corre FUERA de React; por eso useEffect es necesario:
    // sincroniza algo externo al renderizado (un temporizador del navegador)
    // con el estado interno del componente.
    const intervalId = setInterval(() => {
      setSeconds(Math.floor((Date.now() - startTimestamp) / 1000))
    }, 1000) // ← punto de modificación en vivo: cambiar a 100 para ver el efecto x10

    // La función que retorna useEffect es la "limpieza" (cleanup).
    // React la ejecuta automáticamente cuando el componente se
    // desmonta, evitando fugas de memoria por timers huérfanos.
    return () => clearInterval(intervalId)
  }, [startTimestamp]) // ← dependencias: el efecto se reinicia solo si cambia esto

  return seconds
}
