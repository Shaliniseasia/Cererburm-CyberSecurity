import { WrongFile } from "@/components/service/explainers/WrongFile";
import { Covers } from "@/components/service/methods/Covers";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { FindingsList } from "@/components/service/samples/FindingsList";
import { penetrationTesting } from "@/content/service-pages/penetration-testing";

export const metadata = serviceMetadata("penetration-testing");

export default function PenetrationTestingPage() {
  return (
    <ServicePage slug="penetration-testing" content={penetrationTesting} sample={<FindingsList />}>
      <WrongFile />
      <Covers slug="penetration-testing" {...penetrationTesting.covers} />
    </ServicePage>
  );
}
