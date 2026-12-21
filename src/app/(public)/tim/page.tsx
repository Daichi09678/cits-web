import { permanentRedirect } from "next/navigation";

/** Redirect legacy Indonesian team URL to the integrated company team section. */
export default function TimPage() {
  permanentRedirect("/about#tim-kami");
}
