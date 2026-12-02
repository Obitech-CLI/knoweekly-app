"use client";

import { useActionState, useEffect, useState } from "react";
import { LoginAdmin } from "./action";
import { Eye, EyeClosed, Lock, User2 } from "lucide-react";
import { useErrorModal, useSuccessModal } from "@/app/contexts/feedbackContext";
import { useRouter } from "next/navigation";
import { ClipLoader } from "react-spinners";

const initialState = { error: "", success: "" };

export function LoginForm() {
  const [state, action, pending] = useActionState(LoginAdmin, initialState);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [remember, setRemember] = useState(false);

  const { setSuccessMsg } = useSuccessModal();
  const { setErrorMsg } = useErrorModal();

  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      setSuccessMsg(state.success);

      if (remember) {
        localStorage.setItem("rememberKnoweekly", JSON.stringify(formData));
      } else {
        localStorage.removeItem("rememberKnoweekly");
      }
      router.replace("/admin/dashboard");
    }
    if (state.error) {
      setErrorMsg(state.error);
    }
  }, [state]);

  useEffect(() => {
    const stored = localStorage.getItem("rememberKnoweekly");

    if (stored) {
      const res = JSON.parse(stored);
      setFormData({
        username: res.username,
        password: res.password,
      });
      setRemember(true);
    }
  }, []);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };
  return (
    <form action={action} className="auth">
      <h3>welcome back</h3>
      <label>
        <User2 />
        <input
          type="text"
          name="username"
          defaultValue={formData.username}
          placeholder="enter username..."
          onChange={handleFormChange}
        />
      </label>
      <label>
        <Lock />
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          defaultValue={formData.password}
          placeholder="enter password..."
          onChange={handleFormChange}
        />

        <span onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <Eye /> : <EyeClosed />}
        </span>
      </label>
      <div className="remember-me">
        <span>remember me</span>
        <input
          type="checkbox"
          checked={remember}
          onChange={(e) => setRemember(e.target.checked)}
        />
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "logging..." : "login"}
        {pending && <ClipLoader size={25} color="white" />}
      </button>
    </form>
  );
}
