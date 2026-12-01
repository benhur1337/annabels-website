"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { locales, type Locale } from "./config";

export async function setLocale(locale: string) {
  if (!locales.includes(locale as Locale)) return;

  const store = await cookies();
  store.set("locale", locale, { path: "/", maxAge: 60 * 60 * 24 * 365 });
  revalidatePath("/", "layout");
}
