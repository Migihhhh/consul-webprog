import { Link, useNavigate } from "react-router-dom";
import Button from "../../components/Button";

const inputClasses =
  "mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition-all placeholder:text-zinc-600 focus:border-zinc-500 focus:bg-zinc-800 focus:ring-1 focus:ring-zinc-500";

const SignInPage = () => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Normally you'd handle authentication here
    navigate("/dashboard");
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-2">
        Welcome Back
      </p>
      <h1 className="text-4xl font-black tracking-tighter text-white sm:text-5xl">
        Sign In
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Access your dashboard and continue crafting your cinematic stories.
      </p>

      <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
        <div>
          <label htmlFor="signin-email" className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Email Address
          </label>
          <input
            id="signin-email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="signin-password" className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              Password
            </label>
            <button type="button" className="text-xs font-bold text-zinc-500 hover:text-white transition-colors">
              Forgot?
            </button>
          </div>
          <input
            id="signin-password"
            type="password"
            placeholder="••••••••"
            autoComplete="current-password"
            className={inputClasses}
          />
        </div>

        <div className="flex items-center gap-3 py-2">
          <input type="checkbox" className="h-4 w-4 rounded border-zinc-800 bg-zinc-900 text-zinc-100 accent-zinc-100" />
          <span className="text-xs font-medium text-zinc-400">Keep me signed in</span>
        </div>

        <Button type="submit" variant="secondary" classname="w-full py-4 text-xs">
          Continue to Dashboard
        </Button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-900" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-zinc-950 px-4 text-zinc-600 font-bold tracking-widest">Or continue with</span>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Button type="button" variant="primary" classname="w-full py-3 text-[10px]">
            Google
          </Button>
          <Button type="button" variant="primary" classname="w-full py-3 text-[10px]">
            Apple ID
          </Button>
        </div>
      </form>

      <div className="mt-10 pt-6 border-t border-zinc-900 text-center">
        <p className="text-sm text-zinc-500">
          New here?{" "}
          <Link to="/auth/signup" className="font-bold text-white hover:text-zinc-400 transition-colors">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
