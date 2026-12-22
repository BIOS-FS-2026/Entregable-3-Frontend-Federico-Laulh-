import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { apiRequest } from "../api";
import type { ListaSeries } from "../types";

export function SeriesPage() {
  const [datos, setDatos] = useState<ListaSeries | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const cargar = async () => {
      try {
        setCargando(true);
        setError("");
        const resultado = await apiRequest<ListaSeries>(
          `/api/series?titulo=${encodeURIComponent(busqueda)}&page=1&limit=20`
        );
        setDatos(resultado);
      } catch (error) {
        setError(error instanceof Error ? error.message : "No se pudieron cargar las series");
      } finally {
        setCargando(false);
      }
    };
    cargar();
  }, [busqueda]);

  return (
    <section>
      <div className="page-heading">
        <div>
          <h1>Inicio</h1>
        </div>
        <input
          className="search"
          placeholder="Buscar series"
          value={busqueda}
          onChange={(event) => setBusqueda(event.target.value)}
        />
      </div>
      {cargando && <p className="state">Cargando series...</p>}
      {error && <p className="error state">{error}</p>}
      {!cargando && !error && (
        <div className="grid">
          {datos?.datos.map((serie) => (
            <Link className="series-card" key={serie.id} to={`/series/${serie.id}`}>
              <h2>{serie.titulo}</h2>
              <span className="genre">{serie.genero}</span>
              <p>{serie.temporadas} temporada{serie.temporadas === 1 ? "" : "s"}</p>
              <p>{serie.anio} · {serie.plataforma?.nombre || "Sin plataforma"}</p>
            </Link>
          ))}
          {datos?.datos.length === 0 && <p>No se encontraron series.</p>}
        </div>
      )}
    </section>
  );
}
