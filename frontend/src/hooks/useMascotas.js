import { useEffect, useState } from 'react'
import { api } from '../servicios/api.js'

export function useMascotas(buscar = '') {
  const [mascotas, setMascotas] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')
  const [numeroRecarga, setNumeroRecarga] = useState(0)

  function recargar() {
    setNumeroRecarga((numero) => numero + 1)
  }

  useEffect(() => {
    async function cargarMascotas() {
      setCargando(true)
      setError('')

      try {
        const datos = await api.mascotas(buscar)
        setMascotas(datos)
      } catch (err) {
        setError(err.message)
      } finally {
        setCargando(false)
      }
    }

    cargarMascotas()
  }, [buscar, numeroRecarga])

  return { mascotas, cargando, error, recargar }
}
