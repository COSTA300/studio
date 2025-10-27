import { ReportGenerator } from "@/components/reports/report-generator";
import { PageHeader } from "@/components/page-header";

export default function ReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports"
        description="Generate financial reports and gain insights using AI."
      />
      <ReportGenerator />
    </div>
  );
}
