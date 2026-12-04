import { ServiceFlow } from "./ServiceFlow";
import type { ServiceContent } from "../lib/services";

export function ServiceVisual({ service }: { service: ServiceContent }) {
  return <ServiceFlow slug={service.slug} />;
}
