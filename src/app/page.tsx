import { StructuredData } from "@/components/StructuredData";
import { Closing } from "@/components/sections/Closing";
import { Finding } from "@/components/sections/Finding";
import { Hero } from "@/components/sections/Hero";
import { Industries } from "@/components/sections/Industries";
import { Quantum } from "@/components/sections/Quantum";
import { Services } from "@/components/sections/Services";
import { routes, site } from "@/content/site";
import { organization, serviceList, webPage, website } from "@/lib/schema";

export default function HomePage() {
  return (
    <>
      <StructuredData graph={[organization(), website(), webPage({ name: site.title, description: site.description, path: routes.home }), serviceList()]} />
      <Hero />
      <Finding />
      <Services />
      <Quantum />
      <Industries />
      <Closing id="contact" direct />
    </>
  );
}
