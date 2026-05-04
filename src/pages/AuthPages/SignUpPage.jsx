import { Link } from "react-router-dom";
import Button from "../../components/Button";

const inputClasses =
  "mt-2 w-full rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-3 text-sm text-zinc-100 outline-none transition-all placeholder:text-zinc-600 focus:border-zinc-500 focus:bg-zinc-800 focus:ring-1 focus:ring-zinc-500";

const SignUpPage = () => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-zinc-500 mb-2">
        Join the Studio
      </p>
      <h1 className="text-4xl font-black tracking-tighter text-white sm:text-5xl">
        Sign Up
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-zinc-400">
        Start your journey with a professional post-production environment.
      </p>

      <form className="mt-10 space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="first-name" className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              First Name
            </label>
            <input
              id="first-name"
              type="text"
              placeholder="Miggy"
              autoComplete="given-name"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="last-name" className="text-xs font-bold uppercase tracking-widest text-zinc-500">
              Last Name
            </label>
            <input
              id="last-name"
              type="text"
              placeholder="Consul"
              autoComplete="family-name"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="signup-email" className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Email Address
          </label>
          <input
            id="signup-email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="signup-password" className="text-xs font-bold uppercase tracking-widest text-zinc-500">
            Password
          </label>
          <input
            id="signup-password"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            className={inputClasses}
          />
          <p className="mt-2 text-[10px] font-medium text-zinc-600 uppercase tracking-wider">
            Minimum 8 characters with mixed types
          </p>
        </div>

        <Button type="submit" variant="secondary" classname="w-full py-4 text-xs">
          Create Creator Account
        </Button>

        <div className="relative py-4">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-900" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-zinc-950 px-4 text-zinc-600 font-bold tracking-widest">Or sign up with</span>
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
          Already have an account?{" "}
          <Link to="/auth/signin" className="font-bold text-white hover:text-zinc-400 transition-colors">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
