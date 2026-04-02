import { draftMode } from "next/headers";
import { DraftBadge } from "./DraftBadge";

export async function DraftIndicator() {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return null;
  return <DraftBadge />;
}
