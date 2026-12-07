import type { Metadata } from "next";
import { ServicePage } from "../../../components/ServicePage";
import { services } from "../../../lib/services";
import { pageMetadata } from "../../../lib/seo";
import { serviceSeo, serviceTitle } from "../../../lib/service-seo";
const service = services["google-ads"];
export const metadata: Metadata = pageMetadata({
  title: serviceTitle("google-ads", service.name),
  description: serviceSeo["google-ads"].description,
  path: "/services/google-ads",
});
export default function GoogleAdsPage() {
  return <ServicePage service={service} />;
}
