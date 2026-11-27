function Inicio({ onCargar }) {
  return (
    <main className="inicio">
      <h1>Inicio</h1>

      <div className="datos">
        <p>ANA ISABEL ICÚ SON</p>
        <p>CARNÉ: 25004137</p>
      </div>

      <button className="btn-cargar" onClick={onCargar}>
        Cargar
      </button>
    </main>
  )
}

export default Inicio