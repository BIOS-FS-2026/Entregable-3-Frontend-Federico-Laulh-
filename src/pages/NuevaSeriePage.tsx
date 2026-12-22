import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import { z } from "zod";
import { apiRequest } from "../api";
import type { Plataforma, Serie } from "../types";

const schema = z.object({
  titulo: z.string().min(1, "El título es obligatorio"),
  genero: z.string().min(2, "El género es obligatorio"),
  temporadas: z.coerce.number({
    invalid_type_error: "Ingresa la cantidad de temporadas",
  }).int("Debe ser un entero").positive("Debe ser un entero positivo"),
  anio: z.coerce.number({
    invalid_type_error: "Ingresa el año",
  }).int("Debe ser un entero").min(1950, "El año debe ser desde 1950").max(2030, "El año debe ser hasta 2030"),
  plataformaId: z.coerce.number().int().positive("Selecciona una plataforma"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  modo?: "crear" | "editar";
}

export function NuevaSeriePage({ modo = "crear" }: Props) {
  const navigate = useNavigate();
  const { id } = useParams();
  const [plataformas, setPlataformas] = useState<Plataforma[]>([]);
  const [cargando, setCargando] = useState(true);
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  useEffect(() => {
    const cargarFormulario = async () => {
      try {
        setCargando(true);
        const solicitudes: [Promise<Plataforma[]>, Promise<Serie> | null] = [
          apiRequest<Plataforma[]>("/api/plataformas"),
          modo === "editar" && id ? apiRequest<Serie>(`/api/series/${id}`) : null,
        ];
        const plataformasCargadas = await solicitudes[0];
        setPlataformas(plataformasCargadas);

        if (solicitudes[1]) {
          const serie = await solicitudes[1];
          reset({
            titulo: serie.titulo,
            genero: serie.genero,
            temporadas: serie.temporadas,
            anio: serie.anio,
            plataformaId: serie.plataformaId,
          });
        }
      } catch (error) {
        setError("root", {
          message: error instanceof Error ? error.message : "No se pudo cargar el formulario",
        });
      } finally {
        setCargando(false);
      }
    };

    void cargarFormulario();
  }, [id, modo, reset, setError]);

  const submit = async (data: FormData) => {
    try {
      const serie = await apiRequest<Serie>(
        modo === "editar" ? `/api/series/${id}` : "/api/series",
        {
        method: modo === "editar" ? "PUT" : "POST",
        body: JSON.stringify(data),
        }
      );
      navigate(`/series/${serie.id}`);
    } catch (error) {
      setError("root", {
        message:
          error instanceof Error
            ? error.message
            : `No se pudo ${modo === "editar" ? "actualizar" : "crear"} la serie`,
      });
    }
  };

  return (
    <section className="card form-card">
      <h1>{modo === "editar" ? "Editar serie" : "Nueva serie"}</h1>
      {cargando && <p>Cargando datos...</p>}
      <form onSubmit={handleSubmit(submit)}>
        <label>Título<input {...register("titulo")} />{errors.titulo && <span className="error">{errors.titulo.message}</span>}</label>
        <label>Género<input {...register("genero")} />{errors.genero && <span className="error">{errors.genero.message}</span>}</label>
        <label>Temporadas<input className="number-input" type="number" inputMode="numeric" {...register("temporadas")} />{errors.temporadas && <span className="error">{errors.temporadas.message}</span>}</label>
        <label>Año<input className="number-input" type="number" inputMode="numeric" {...register("anio")} />{errors.anio && <span className="error">{errors.anio.message}</span>}</label>
        <label>
          Plataforma
          <select {...register("plataformaId")} defaultValue="">
            <option value="" disabled>Seleccionar plataforma</option>
            {plataformas.map((plataforma) => (
              <option key={plataforma.id} value={plataforma.id}>{plataforma.nombre}</option>
            ))}
          </select>
          {errors.plataformaId && <span className="error">{errors.plataformaId.message}</span>}
        </label>
        {errors.root && <p className="error">{errors.root.message}</p>}
        <button disabled={isSubmitting || cargando}>
          {isSubmitting
            ? "Guardando..."
            : modo === "editar"
              ? "Guardar cambios"
              : "Guardar serie"}
        </button>
      </form>
    </section>
  );
}
