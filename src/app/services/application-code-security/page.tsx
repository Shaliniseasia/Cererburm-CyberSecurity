import { StageArt, stageArt } from "@/components/graphics/StageArt";
import { InsideView } from "@/components/service/explainers/InsideView";
import { Steps } from "@/components/service/methods/Steps";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { CodeFinding } from "@/components/service/samples/CodeFinding";
import { applicationCodeSecurity } from "@/content/service-pages/application-code-security";

export const metadata = serviceMetadata("application-code-security");

export default function ApplicationCodeSecurityPage() {
  return (
    <ServicePage slug="application-code-security" content={applicationCodeSecurity} sample={<CodeFinding />}>
      <InsideView />
      <Steps
        id="application-code-security-tiers"
        title={applicationCodeSecurity.tiers.title}
        intro={applicationCodeSecurity.tiers.intro}
        kind="choice"
        steps={applicationCodeSecurity.tiers.options.map((option, index) => ({ ...option, art: <StageArt {...stageArt.tiers[index]} /> }))}
      />
    </ServicePage>
  );
}
