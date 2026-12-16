import Form from "next/form";
import type { Site } from "@/data/site";
import { buttonClass } from "./styles";

/** Sends the address to /check. A plain GET form, so each result has its own link to share. */
export function CheckForm({ copy: check, address }: { copy: Site["check"]; address?: string }) {
  return (
    <Form action="/check" className="w-full max-w-xl">
      <label htmlFor="check-url" className="font-bold">
        {check.inputLabel}
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        {/* Not type="url", which refuses addresses typed without https:// */}
        <input
          id="check-url"
          name="url"
          key={address}
          defaultValue={address}
          required
          maxLength={500}
          inputMode="url"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          placeholder={check.example}
          className="min-w-0 flex-1 rounded-lg bg-white px-4 py-3 ring-1 ring-pencil ring-inset placeholder:text-pencil"
        />
        <button type="submit" className={`${buttonClass} cursor-pointer bg-ink text-white hover:bg-night`}>
          {check.button}
        </button>
      </div>
    </Form>
  );
}
