"use client";

import { useId, useState } from "react";
import type { Site } from "@/data/site";
import { smallButton } from "./styles";

export function BookingTry({ copy: t }: { copy: Site["tries"]["booking"] }) {
  const name = useId();
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (time) setBooked(true);
      }}
    >
      <p>{t.intro}</p>
      <fieldset disabled={booked} className="mt-3">
        <legend className="sr-only">{t.legend}</legend>
        <div className="grid grid-cols-3 gap-2">
          {t.slots.map((slot) => (
            <label
              key={slot.time}
              className={`rounded-lg py-2.5 text-center tabular-nums ring-1 ring-inset has-checked:bg-marker has-checked:font-semibold has-checked:ring-2 has-checked:ring-night has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink ${
                slot.taken ? "text-pencil line-through ring-rule" : "cursor-pointer bg-white ring-pencil"
              }`}
            >
              <input
                type="radio"
                name={name}
                className="sr-only"
                disabled={slot.taken}
                checked={time === slot.time}
                onChange={() => setTime(slot.time)}
              />
              {slot.time}
              {slot.taken && <span className="sr-only"> {t.takenLabel}</span>}
            </label>
          ))}
        </div>
      </fieldset>
      <p role="status" className={booked ? "mt-4" : ""}>
        {booked && t.booked.replace("{time}", time)}
      </p>
      {booked ? (
        <button
          type="button"
          className={`${smallButton} mt-4`}
          onClick={() => {
            setBooked(false);
            setTime("");
          }}
        >
          {t.again}
        </button>
      ) : (
        <button type="submit" disabled={!time} className={`${smallButton} mt-4`}>
          {t.book}
        </button>
      )}
    </form>
  );
}
