import { StageArt, stageArt } from "@/components/graphics/StageArt";
import { Questionnaire } from "@/components/service/explainers/Questionnaire";
import { Steps } from "@/components/service/methods/Steps";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { GapReport } from "@/components/service/samples/GapReport";
import { complianceReadiness } from "@/content/service-pages/compliance-readiness";

export const metadata = serviceMetadata("compliance-readiness");

export default function ComplianceReadinessPage() {
  return (
    <ServicePage slug="compliance-readiness" content={complianceReadiness} sample={<GapReport />}>
      <Questionnaire />
      <Steps
        id="compliance-readiness-handover"
        title={complianceReadiness.handover.title}
        intro={complianceReadiness.handover.intro}
        kind="sequence"
        steps={complianceReadiness.handover.steps.map((step, index) => ({ ...step, art: <StageArt {...stageArt.handover[index]} /> }))}
      />
    </ServicePage>
  );
}
