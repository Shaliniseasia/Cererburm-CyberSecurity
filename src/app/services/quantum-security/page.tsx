import { StageArt, stageArt } from "@/components/graphics/StageArt";
import { Dates } from "@/components/service/explainers/Dates";
import { Steps } from "@/components/service/methods/Steps";
import { ServicePage, serviceMetadata } from "@/components/service/ServicePage";
import { EncryptionInventory } from "@/components/service/samples/EncryptionInventory";
import { quantumSecurity } from "@/content/service-pages/quantum-security";

export const metadata = serviceMetadata("quantum-security");

export default function QuantumSecurityPage() {
  return (
    <ServicePage slug="quantum-security" content={quantumSecurity} sample={<EncryptionInventory />}>
      <Dates />
      <Steps
        id="quantum-security-stages"
        title={quantumSecurity.stages.title}
        intro={quantumSecurity.stages.intro}
        kind="sequence"
        steps={quantumSecurity.stages.steps.map((step, index) => ({ label: step.when, title: step.title, text: step.text, art: <StageArt {...stageArt.quantum[index]} /> }))}
      />
    </ServicePage>
  );
}
