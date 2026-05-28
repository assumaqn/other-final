import LoginInput from "../../ui/LoginInput";
import SpinnerMini from "../../ui/SpinnerMini";

function LoginForm({ onLogin, setPassword, setEmail, isPending }) {
  return (
    <form className="space-y-5" onSubmit={onLogin}>
      {/* Email */}

      <LoginInput
        label="Email address"
        disabled={isPending}
        onchange={(e) => setEmail(e.target.value)}
        type="email"
        placeholder="you@example.com"
      />
      {/*password*/}
      <LoginInput
        label="Password"
        disabled={isPending}
        onchange={(e) => setPassword(e.target.value)}
        type="password"
        placeholder="••••••••"
      />

      <button
        type="submit"
        disabled={isPending}
        className="flex w-full cursor-pointer items-center justify-center bg-[#0f2a2a] py-3 text-sm uppercase tracking-widest text-white transition hover:opacity-90 disabled:cursor-not-allowed"
      >
        {isPending ? (
          <div className="flex items-center gap-2">
            <SpinnerMini /> <span>Login...</span>
          </div>
        ) : (
          "Login"
        )}
      </button>
    </form>
  );
}

export default LoginForm;
