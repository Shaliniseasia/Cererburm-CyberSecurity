import { LegalClock } from "@/components/service/explainers/LegalClock";
import { Drills } from "@/components/service/methods/Drills";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { Scorecard } from "@/components/service/samples/Scorecard";
import { breachDrill } from "@/content/service-pages/breach-drill";

export const metadata = serviceMetadata("breach-drill");

export default function BreachDrillPage() {
  return (
    <ServicePage slug="breach-drill" content={breachDrill} sample={<Scorecard />}>
      <LegalClock />
      <Drills />
    </ServicePage>
  );
}
