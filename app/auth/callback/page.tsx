import type { Metadata } from "next";
import CallbackClient from "./callback-client";

export const metadata: Metadata = {
  title: "Admin Sign In | MATIG Technologix",
  robots: { index: false, follow: false },
};
export const dynamic = "force-dynamic";

export default function Page() {
  return <CallbackClient />;
}
