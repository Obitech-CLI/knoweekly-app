"use client";

import { useEffect, useState } from "react";
import { Countries } from "./Countries";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ChevronDown, X } from "lucide-react";

export default function SelectCountries({ pcountry }: { pcountry: string }) {
  const [selectedCountry, setCountry] = useState("");
  const [showCountries, setShowCountries] = useState(false);
  const searchParams = useSearchParams();
  const router = useRouter();

  const pathname = usePathname();

  const handleSelect = (country: string) => {
    if (!country) return;
    const params = new URLSearchParams(searchParams.toString());
    if (country) {
      params.set("country", country);
    }
    if (pathname === "/") {
      router.push(`/news-discoveries?${params}`);
    } else {
      router.replace(`/news-discoveries?${params}`);
    }
    setShowCountries(false);
  };

  const openCountries = () => {
    if (pathname !== "/news-discoveries") return;
    setShowCountries(true);
  };

  useEffect(() => {
    if (pcountry) return;
    openCountries();
  }, [pcountry]);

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
        style={{ backgroundColor: "#00539c" }}
      >
        {pcountry ? pcountry : "choose your country"}
        <ChevronDown></ChevronDown>
      </button>
      {showCountries && (
        <div className="countries">
          <div>
            <h2>choose country</h2>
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
