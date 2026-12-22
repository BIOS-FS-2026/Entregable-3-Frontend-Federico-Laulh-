import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { z } from "zod";
import { useAuth } from "../AuthContext";

const schema = z.object({
  email: z.string().email("El email no es válido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  modo: "login" | "registro";
}

export function AuthPage({ modo }: Props) {
  const { login, registro } = useAuth();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const submit = async (data: FormData) => {
    try {
      if (modo === "login") {
        await login(data.email, data.password);
        navigate("/");
      } else {
        await registro(data.email, data.password);
        await login(data.email, data.password);
        navigate("/");
      }
    } catch (error) {
      setError("root", {
        message: error instanceof Error ? error.message : "Ocurrió un error",
      });
    }
  };

  return (
    <section className="card auth-card">
      <h1>{modo === "login" ? "Iniciar sesión" : "Crear cuenta"}</h1>
      <form onSubmit={handleSubmit(submit)}>
        <label>
          Email
          <input type="email" {...register("email")} />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </label>
        <label>
          Contraseña
          <input type="password" {...register("password")} />
          {errors.password && <span className="error">{errors.password.message}</span>}
        </label>
        {errors.root && <p className="error">{errors.root.message}</p>}
        <button disabled={isSubmitting}>
          {isSubmitting ? "Procesando..." : modo === "login" ? "Ingresar" : "Registrarme"}
        </button>
      </form>
    </section>
  );
}
