import type { Metadata } from "next";
import { ServicePage } from "../../../components/ServicePage";
import { services } from "../../../lib/services";
import { pageMetadata } from "../../../lib/seo";
import { serviceSeo, serviceTitle } from "../../../lib/service-seo";
const service = services["amazon-ppc"];
export const metadata: Metadata = pageMetadata({
  title: serviceTitle("amazon-ppc", service.name),
  description: serviceSeo["amazon-ppc"].description,
  path: "/services/amazon-ppc",
});
export default function AmazonPpcPage() {
  return <ServicePage service={service} />;
}
