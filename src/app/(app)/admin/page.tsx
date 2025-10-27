import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function AdminPage() {
  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="Customer support and user management."
      />
      <Card>
        <CardHeader>
          <CardTitle>Customer Support</CardTitle>
          <CardDescription>
            This is where you'll manage user queries and support tickets.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center text-muted-foreground py-12">
            Support features are not yet implemented.
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
