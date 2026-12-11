import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../redux/clientActions.js";

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const dispatch = useDispatch();
  const history = useHistory();
  const location = useLocation();

  async function onSubmit({ email, password, rememberMe }) {
    try {
      await dispatch(loginUser(email.trim(), password, rememberMe));
      history.replace(location.state?.from || "/");
    } catch (error) {
      const message = error.response?.data?.message;
      toast.error(typeof message === "string" ? message : "Login failed. Check your email and password.");
    }
  }

  return (
    <section className="px-6 py-12">
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mx-auto flex max-w-sm flex-col gap-4">
        <h1 className="text-3xl font-bold">Login</h1>
        <label>
          Email
          <input className="block w-full rounded border p-2" type="email" autoComplete="email"
            {...register("email", {
              required: "Email is required.",
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Enter a valid email address." },
            })}
          />
        </label>
        {errors.email && <p role="alert" className="text-red-600">{errors.email.message}</p>}
        <label>
          Password
          <input className="block w-full rounded border p-2" type="password"
            autoComplete="current-password" {...register("password")}
          />
        </label>
        <label className="flex items-center gap-2">
          <input type="checkbox" {...register("rememberMe")} />
          Remember me
        </label>
        <button type="submit" disabled={isSubmitting} className="rounded bg-[#23A6F0] p-2 font-bold text-white disabled:opacity-60">
          {isSubmitting ? "Logging in..." : "Login"}
        </button>
      </form>
    </section>
  );
}
