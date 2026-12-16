"use client";

import { useActionState, useEffect, useState } from "react";
import { CreateBlog } from "./action";
import { Countries } from "@/app/components/Countries";
import { ChevronDown } from "lucide-react";
import { useErrorModal, useSuccessModal } from "@/app/contexts/feedbackContext";
import { ClipLoader } from "react-spinners";

const initialState = {
  error: "",
  success: "",
};

export function AddForm() {
  const [state, action, pending] = useActionState(CreateBlog, initialState);
  const [showCountries, setShowCountries] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState("");

  const { setSuccessMsg } = useSuccessModal();
  const { setErrorMsg } = useErrorModal();

  const getLocalDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const today = new Date();
  const maxDate = getLocalDate(today);

  const minDate = new Date(today);
  minDate.setDate(minDate.getDate() - 7);

  const min = getLocalDate(minDate);

  const selectedDate = maxDate;

  const [date, setDate] = useState(selectedDate);

  useEffect(() => {
    if (state.success) {
      setSuccessMsg(state.success);
      setSelectedCountry("");
    }
    if (state.error) {
      setErrorMsg(state.error);
    }
  }, [state]);

  useEffect(() => {
    document.body.style.overflow = showCountries ? "hidden" : "";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showCountries]);
  return (
    <form action={action} className="create">
      <label>
        <input
          type="date"
          name="date"
          value={date}
          min={min}
          max={maxDate}
          onChange={(e) => {
            const newDate = e.target.value;

            if (newDate < min || newDate > maxDate) {
              return;
            }

            setDate(newDate);
          }}
        />
      </label>
      <label className="select">
        <input type="hidden" name="country" defaultValue={selectedCountry} />
        <button type="button" onClick={() => setShowCountries(!showCountries)}>
          {selectedCountry ? selectedCountry : "choose a country"}
          <ChevronDown />
        </button>
        {showCountries && (
          <div>
            <h2>select countries</h2>
            {Countries.length ? (
              <ul>
                {Countries.map((country) => (
                  <li
                    key={country.id}
                    onClick={() => setSelectedCountry(country.country)}
                  >
                    {country.country}
                  </li>
                ))}
              </ul>
            ) : (
              <p>no countries</p>
            )}
          </div>
        )}
      </label>
      <label>
        headline
        <input type="text" name="headline" placeholder="enter headline..." />
      </label>
      <label>
        description
        <textarea name="description" placeholder="enter description..." />
      </label>
      <label>
        source
        <input name="source" placeholder="enter source..." />
      </label>
      <label>
        source link
        <input name="source-link" placeholder="enter source link..." />
      </label>
      <button type="submit" disabled={pending}>
        {pending ? "creating..." : "create"}
        {pending && <ClipLoader size={25} color="white" />}
      </button>
    </form>
  );
}
