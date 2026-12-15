import type { Service } from "@/data/site";
import { BookingTry } from "./BookingTry";
import { ChatTry } from "./ChatTry";
import { CleanupTry } from "./CleanupTry";
import { ExpensesTry } from "./ExpensesTry";
import { InvoiceTry } from "./InvoiceTry";

const tries = {
  booking: BookingTry,
  chat: ChatTry,
  invoice: InvoiceTry,
  cleanup: CleanupTry,
  expenses: ExpensesTry,
};

export function TryIt({ kind }: { kind: NonNullable<Service["tryIt"]> }) {
  const Try = tries[kind];
  return <Try />;
}
