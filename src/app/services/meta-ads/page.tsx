import type { Metadata } from "next";
import { ServicePage } from "../../../components/ServicePage";
import { services } from "../../../lib/services";
import { pageMetadata } from "../../../lib/seo";
import { serviceSeo, serviceTitle } from "../../../lib/service-seo";
const service = services["meta-ads"];
export const metadata: Metadata = pageMetadata({
  title: serviceTitle("meta-ads", service.name),
  description: serviceSeo["meta-ads"].description,
  path: "/services/meta-ads",
});
export default function MetaAdsPage() {
  return <ServicePage service={service} />;
}
