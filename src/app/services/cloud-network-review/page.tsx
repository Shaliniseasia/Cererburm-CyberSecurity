import { SharedStack } from "@/components/service/explainers/SharedStack";
import { Covers } from "@/components/service/methods/Covers";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { AccessRoute } from "@/components/service/samples/AccessRoute";
import { cloudNetworkReview } from "@/content/service-pages/cloud-network-review";

export const metadata = serviceMetadata("cloud-network-review");

export default function CloudNetworkReviewPage() {
  return (
    <ServicePage slug="cloud-network-review" content={cloudNetworkReview} sample={<AccessRoute />}>
      <SharedStack />
      <Covers slug="cloud-network-review" {...cloudNetworkReview.covers} />
    </ServicePage>
  );
}
