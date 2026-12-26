"use client";

import { useEffect } from "react";

import { clearStart } from "./start-storage";

/** Rendered by the editor: once a draft is open, there is nothing left to resume. */
export function ForgetStart({ owner }: { owner: string }) {
  useEffect(() => clearStart(owner), [owner]);
  return null;
}
