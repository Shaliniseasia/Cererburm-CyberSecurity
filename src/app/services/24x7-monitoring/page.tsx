import { StageArt, stageArt } from "@/components/graphics/StageArt";
import { EmptyOffice } from "@/components/service/explainers/EmptyOffice";
import { Steps } from "@/components/service/methods/Steps";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { NightLog } from "@/components/service/samples/NightLog";
import { monitoring } from "@/content/service-pages/24x7-monitoring";

export const metadata = serviceMetadata("24x7-monitoring");

export default function MonitoringPage() {
  return (
    <ServicePage slug="24x7-monitoring" content={monitoring} sample={<NightLog />}>
      <EmptyOffice />
      <Steps
        id="24x7-monitoring-stages"
        title={monitoring.stages.title}
        intro={monitoring.stages.intro}
        kind="sequence"
        steps={monitoring.stages.steps.map((step, index) => ({ label: step.when, title: step.title, text: step.text, art: <StageArt {...stageArt.monitoring[index]} /> }))}
      />
    </ServicePage>
  );
}
