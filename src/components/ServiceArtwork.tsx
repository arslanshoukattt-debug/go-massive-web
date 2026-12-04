import { ServiceFlow } from "./ServiceFlow";

/** Process diagrams use the actual service scope, never simulated client data. */
export function ServiceArtwork({ slug, compact = false }: { slug: string; compact?: boolean }) {
  return <ServiceFlow slug={slug} compact={compact} />;
}
