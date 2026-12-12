"use client";

import { Countries } from "@/app/components/Countries";
import { useRouter, useSearchParams } from "next/navigation";
import "./modify.css";
import { useEffect, useState } from "react";
import { ChevronDown, X } from "lucide-react";

export default function SelectAdminCountries({
  pcountry,
}: {
  pcountry: string;
}) {
  const [selectedCountry, setCountry] = useState("");
  const searchParams = useSearchParams();
  const router = useRouter();

  const [showCountries, setShowCountries] = useState(false);

  const handleSelect = (country: string) => {
    if (!country) return;
    const params = new URLSearchParams(searchParams.toString());
    if (country) {
      params.set("country", country);
    }
    router.push(`/admin/manage-blogs?${params}`);
    setShowCountries(false);
  };

  useEffect(() => {
    document.body.style.overflow = showCountries ? "hidden" : "";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showCountries]);
  return (
    <div className="selectCountries">
      <button
        type="button"
        onClick={() => setShowCountries(true)}
        style={{ backgroundColor: "#00539c", color: "white" }}
      >
        {pcountry ? pcountry : "choose your country"}
        <ChevronDown></ChevronDown>
      </button>
      {showCountries && (
        <div className="countries">
          <div>
            <button
              type="button"
              onClick={() => setShowCountries(false)}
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
                      handleSelect(country.country);
                      setCountry(country.country);
                    }}
                    className={pcountry === country.country ? "active" : ""}
                  >
                    <span
                      className={pcountry === country.country ? "flag" : ""}
                    >
                      {country.flag}
                    </span>
                    <span
                      className={pcountry === country.country ? "name" : ""}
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
        </div>
      )}
    </div>
  );
}
