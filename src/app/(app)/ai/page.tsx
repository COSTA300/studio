import { ReportGenerator } from "@/components/reports/report-generator";
import { PageHeader } from "@/components/page-header";

export default function AiPage() {
  return (
    <div>
      <PageHeader
        title="AI Financial Assistant"
        description="Generate financial reports and gain insights using AI."
      />
      <ReportGenerator />
    </div>
  );
}
