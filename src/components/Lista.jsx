import { useEffect, useRef, useState } from 'react'

const KEY = import.meta.env.VITE_XC_KEY
const URL = `https://xeno-canto.org/api/3/recordings?query=cnt%3Aguatemala%20grp%3Abirds&key=${KEY}`

function Lista({ onVolver }) {
  const [aves, setAves] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const audioRef = useRef(null)
const [sonandoId, setSonandoId] = useState(null)

const alternarSonido = (ave) => {
  if (sonandoId === ave.id) {
    audioRef.current.pause()
    setSonandoId(null)
    return
  }

  if (audioRef.current) audioRef.current.pause()

  const audio = new Audio(ave.file)
  audio.onended = () => setSonandoId(null)
  audio.onerror = () => setSonandoId(null)
  audio.play().catch(() => setSonandoId(null))

  audioRef.current = audio
  setSonandoId(ave.id)
}

useEffect(() => {
  return () => audioRef.current?.pause()
}, [])

  useEffect(() => {
    fetch(URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Error ${res.status}`)
        return res.json()
      })
      .then((data) => setAves(data.recordings))
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false))
  }, [])

  return (
    <div className="lista">
      <header className="lista-header">
        <button className="btn-volver" onClick={onVolver}>←</button>
        <h1>Aves de Guatemala</h1>
      </header>

      {cargando && <p className="mensaje">Cargando aves...</p>}
      {error && <p className="mensaje">No se pudo cargar: {error}</p>}

      {aves.map((ave) => (
        <article className="tarjeta" key={ave.id}>
        <button
            className="btn-imagen"
            onClick={() => alternarSonido(ave)}
            aria-label={`Reproducir sonido de ${ave.en}`}
            >
            <img
            src={ave.sono.small}
            alt={`Espectrograma de ${ave.en}`}
            loading="lazy"
            />
            <span className="icono">{sonandoId === ave.id ? '⏸' : '▶'}</span>
        </button>
            <p><strong>Familia:</strong> {ave.gen || 'Sin dato'}</p>
            <p><strong>Nombre:</strong> {ave.en || 'Sin nombre'}</p>
            <p><strong>Ubicación:</strong> {ave.loc || 'Sin dato'}</p>
            <p><strong>Descubridor:</strong> {ave.rec || 'Sin dato'}</p>
        </article>
      ))}
    </div>
  )
}

export default Lista