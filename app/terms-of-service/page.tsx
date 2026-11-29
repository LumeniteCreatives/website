import { LegalPage } from "@/components/LegalPage";
import { getLegalPage } from "@/lib/legal-content";

export default function CodeOfConduct() {
  const data = getLegalPage("terms-of-service");
  return <LegalPage {...data} />;
}
