"use client";

import { useActionState, useEffect, useState } from "react";
import { AddNewsImage, CreateBlog } from "./action";
import { Countries } from "@/app/components/Countries";
import { ChevronDown, Image, X } from "lucide-react";
import { useErrorModal, useSuccessModal } from "@/app/contexts/feedbackContext";
import { ClipLoader } from "react-spinners";

const initialState = {
  error: "",
  success: "",
};

const initialState2 = {
  error: "",
  success: "",
};

export function AddForm() {
  const [state, action, pending] = useActionState(CreateBlog, initialState);
  const [istate, iaction, ipending] = useActionState(
    AddNewsImage,
    initialState2,
  );
  const [addImages, setAddImages] = useState(false);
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
    if (istate.success) {
      setSuccessMsg(istate.success);
    }
    if (istate.error) {
      setErrorMsg(istate.error);
    }
  }, [istate]);

  useEffect(() => {
    document.body.style.overflow = showCountries || addImages ? "hidden" : "";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showCountries, addImages]);

  return (
    <>
      {addImages && (
        <form action={iaction} className="create add-images">
          <button type="button" onClick={() => setAddImages(false)}>
            <X />
          </button>
          <h2>add news images</h2>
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
            <input
              type="hidden"
              name="country"
              defaultValue={selectedCountry}
            />
            <button
              type="button"
              onClick={() => setShowCountries(!showCountries)}
            >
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
            <input type="file" name="file" accept="/*" />
          </label>
          <button type="submit" disabled={ipending}>
            {ipending ? "adding..." : "add image"}
            {ipending && <ClipLoader size={25} color="white" />}
          </button>
        </form>
      )}
      <form action={action} className="create">
        <button
          type="button"
          onClick={() => setAddImages(true)}
          style={{ fontSize: "1rem", width: "100%" }}
        >
          add images
        </button>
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
          <button
            type="button"
            onClick={() => setShowCountries(!showCountries)}
          >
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
          stories
          <textarea name="stories" placeholder="enter json stories..." />
        </label>
        <button type="submit" disabled={pending}>
          {pending ? "creating..." : "create"}
          {pending && <ClipLoader size={25} color="white" />}
        </button>
      </form>
    </>
  );
}
