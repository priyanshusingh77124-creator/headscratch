import { site, type Service } from "@/data/site";
import { BookingTry } from "./BookingTry";
import { ChatTry } from "./ChatTry";
import { CleanupTry } from "./CleanupTry";
import { ExpensesTry } from "./ExpensesTry";
import { InvoiceTry } from "./InvoiceTry";

/** Passes each tool only its own wording, so phones don't download the whole content file. */
export function TryIt({ kind }: { kind: NonNullable<Service["tryIt"]> }) {
  const { tries } = site;
  switch (kind) {
    case "booking":
      return <BookingTry copy={tries.booking} />;
    case "chat":
      return <ChatTry copy={tries.chat} />;
    case "invoice":
      return <InvoiceTry copy={tries.invoice} />;
    case "cleanup":
      return <CleanupTry copy={tries.cleanup} />;
    case "expenses":
      return <ExpensesTry copy={tries.expenses} />;
  }
}
