import { useEffect, useState } from 'react'
import { api } from '../servicios/api.js'

export function useSolicitudes() {
  const [solicitudes, setSolicitudes] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [numeroRecarga, setNumeroRecarga] = useState(0)

  function recargar() {
    setNumeroRecarga((numero) => numero + 1)
  }

  useEffect(() => {
    async function cargarSolicitudes() {
      setCargando(true)
      setError('')

      try {
        const datos = await api.solicitudes()
        setSolicitudes(datos)
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }

    cargarSolicitudes()
  }, [numeroRecarga])

  return { solicitudes, cargando, error, recargar }
}
