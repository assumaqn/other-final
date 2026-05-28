import { useState } from "react";
import { useLogin } from "./useLogin";
import LoginHeader from "./LoginHeader";
import LoginForm from "./LoginForm";
export default function LoginInputs() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate, isPending } = useLogin();
  function handelLogin(e) {
    e.preventDefault();
    console.log("Form submitted:", { email, password });
    if (!email || !password) {
      console.log("Empty fields!");
      return;
    }
    mutate({ email, password });
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f4f1ea] px-4">
      <div className="w-full max-w-md">
        <LoginHeader />

        <div className="bg-transparent">
          <h2 className="mb-2 text-lg font-medium text-gray-900">
            Welcome Back
          </h2>
          <p className="mb-6 text-sm text-gray-500">
            Please enter your credentials to access the System
          </p>

          <LoginForm
            isPending={isPending}
            onLogin={handelLogin}
            setEmail={setEmail}
            setPassword={setPassword}
          />
        </div>
      </div>
    </div>
  );
}
