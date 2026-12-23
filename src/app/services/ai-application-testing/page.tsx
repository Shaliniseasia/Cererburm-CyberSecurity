import { HiddenInstruction } from "@/components/service/explainers/HiddenInstruction";
import { Covers } from "@/components/service/methods/Covers";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { AttackResults } from "@/components/service/samples/AttackResults";
import { aiApplicationTesting } from "@/content/service-pages/ai-application-testing";

export const metadata = serviceMetadata("ai-application-testing");

export default function AiApplicationTestingPage() {
  return (
    <ServicePage slug="ai-application-testing" content={aiApplicationTesting} sample={<AttackResults />}>
      <HiddenInstruction />
      <Covers slug="ai-application-testing" {...aiApplicationTesting.covers} />
    </ServicePage>
  );
}
