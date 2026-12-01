"use client";

import { useActionState, useEffect, useState } from "react";
import { CreateAdmin } from "./action";
import {
  ChevronDown,
  Eye,
  EyeClosed,
  List,
  Lock,
  Mail,
  User2,
  X,
} from "lucide-react";
import { useErrorModal, useSuccessModal } from "@/app/contexts/feedbackContext";
import { Countries } from "@/app/components/Countries";
import { useRouter } from "next/navigation";

const initialState = {
  error: "",
  success: "",
};

export function CreateForm() {
  const [state, action, pending] = useActionState(CreateAdmin, initialState);
  const [showPassword, setShowPassword] = useState(false);

  const [showCountries, setShowCountries] = useState(false);

  const [selectedCountry, setSelectedCountry] = useState("");

  const { setSuccessMsg } = useSuccessModal();
  const { setErrorMsg } = useErrorModal();

  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      setSuccessMsg(state.success);
      router.replace("/admin/dashboard");
    }
    if (state.error) {
      setErrorMsg(state.error);
    }
  }, [state]);

  return (
    <form action={action} className="auth">
      <h3>become an admin</h3>
      <label>
        <User2 />
        <input type="text" name="username" placeholder="enter username..." />
      </label>
      <label>
        <Mail />
        <input type="email" name="email" placeholder="enter email address..." />
      </label>
      <label className="selectCountries">
        <input type="hidden" name="country" defaultValue={selectedCountry} />
        <List />
        <button
          type="button"
          onClick={() => setShowCountries(true)}
          style={{
            backgroundColor: "transparent",
            borderRadius: "20px",
            color: "var(--bg-txt)",
            border: "var(--border)",
            justifyContent: "space-between",
          }}
        >
          {selectedCountry ? selectedCountry : "select country"}
          <ChevronDown />
        </button>
        {showCountries && (
          <div className="countries" style={{ margin: "0 0.5rem" }}>
            <button
              type="button"
              onClick={() => {
                setShowCountries(false);
                setSelectedCountry("");
              }}
              style={{ backgroundColor: "transparent" }}
            >
              <X />
              cancel
            </button>
            {Countries.length ? (
              <>
                {Countries.map((country) => (
                  <button
                    type="button"
                    key={country.id}
                    onClick={() => {
                      setSelectedCountry(country.country);
                      setShowCountries(false);
                    }}
                    className={
                      selectedCountry === country.country ? "active" : ""
                    }
                  >
                    <span
                      className={
                        selectedCountry === country.country ? "flag" : ""
                      }
                    >
                      {country.flag}
                    </span>
                    <span
                      className={
                        selectedCountry === country.country ? "name" : ""
                      }
                    >
                      {country.country}
                    </span>
                  </button>
                ))}
              </>
            ) : (
              <p className="error">no countries</p>
            )}
          </div>
        )}
      </label>
      <label>
        <Lock />
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          placeholder="enter password..."
        />
        <span onClick={() => setShowPassword(!showPassword)}>
          {showPassword ? <Eye /> : <EyeClosed />}
        </span>
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "creating..." : "create"}
      </button>
    </form>
  );
}
