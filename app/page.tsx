import { redirect } from "next/navigation";

/** The tracker lives at /intake; send the root there. */
export default function Home() {
  redirect("/intake");
}
