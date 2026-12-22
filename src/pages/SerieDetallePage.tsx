import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { apiRequest } from "../api";
import { useAuth } from "../AuthContext";
import type { Serie } from "../types";

export function SerieDetallePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { estaAutenticado } = useAuth();
  const [serie, setSerie] = useState<Serie | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [eliminando, setEliminando] = useState(false);

  useEffect(() => {
    setCargando(true);
    setError("");
    apiRequest<Serie>(`/api/series/${id}`)
      .then(setSerie)
      .catch((error) => setError(error instanceof Error ? error.message : "Error"))
      .finally(() => setCargando(false));
  }, [id]);

  const eliminar = async () => {
    if (!id || !window.confirm(`¿Eliminar la serie "${serie?.titulo}"?`)) return;

    try {
      setEliminando(true);
      await apiRequest<void>(`/api/series/${id}`, { method: "DELETE" });
      navigate("/");
    } catch (error) {
      setError(error instanceof Error ? error.message : "No se pudo eliminar la serie");
      setEliminando(false);
    }
  };

  if (cargando) return <p className="state">Cargando detalle...</p>;
  if (error) return <p className="error state">{error}</p>;
  if (!serie) return <p className="state">Serie no encontrada.</p>;

  return (
    <article className="card detail">
      <Link to="/">← Volver al catálogo</Link>
      <h1>{serie.titulo}</h1>
      <span className="genre">{serie.genero}</span>
      <dl>
        <div><dt>Temporadas</dt><dd>{serie.temporadas}</dd></div>
        <div><dt>Año</dt><dd>{serie.anio}</dd></div>
        <div><dt>Plataforma</dt><dd>{serie.plataforma?.nombre || "Sin plataforma"}</dd></div>
      </dl>
      {estaAutenticado && (
        <div className="detail-actions">
          <Link className="button-link" to={`/series/${serie.id}/editar`}>
            Editar serie
          </Link>
          <button
            className="button-danger"
            disabled={eliminando}
            onClick={eliminar}
          >
            {eliminando ? "Eliminando..." : "Eliminar serie"}
          </button>
        </div>
      )}
    </article>
  );
}
