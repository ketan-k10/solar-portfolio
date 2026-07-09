import { FallbackSite } from "@/components/fallback/FallbackSite";
import { Experience } from "@/components/experience/Experience";

/**
 * The SSR 2D fallback is always in the HTML (SEO + no-WebGL + reduced-motion).
 * <Experience> is a client island that, on capable devices, mounts the WebGL
 * solar system over it and hides the fallback.
 */
export default function Home() {
  return (
    <>
      <FallbackSite />
      <Experience />
    </>
  );
}
