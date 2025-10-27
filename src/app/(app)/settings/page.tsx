
"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { version, toggleVersion, isEnterprise } = useVersion();
  const router = useRouter();

  const handleUpgrade = () => {
    router.push('/payment');
  };

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account, business, and subscription."
      />
      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="grid w-full grid-cols-3 max-w-lg">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="business">Business</TabsTrigger>
          <TabsTrigger value="subscription">Subscription</TabsTrigger>
        </TabsList>
        
        <TabsContent value="profile">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your personal details.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" defaultValue="User" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" defaultValue="user@example.com" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="business">
          <Card>
            <CardHeader>
              <CardTitle>Business Information</CardTitle>
              <CardDescription>Manage your business details for invoicing.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="businessName">Business Name</Label>
                <Input id="businessName" placeholder="Your Company LLC" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="123 Business Rd, Suite 100" />
              </div>
              <Button>Save Changes</Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Plan</CardTitle>
              <CardDescription>You are currently on the <span className="font-bold text-primary">{isEnterprise ? "Enterprise" : "Personal"}</span> plan.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-lg border p-4 space-y-2">
                <h4 className="font-semibold">Current Plan: {isEnterprise ? "Enterprise" : "Personal"}</h4>
                <p className="text-sm text-muted-foreground">
                  {isEnterprise 
                    ? "Full access to all features including AI predictions and data downloads." 
                    : "Basic access for personal financial tracking."}
                </p>
              </div>
               <div className="flex items-center space-x-2">
                <Label htmlFor="enterprise-mode" className="font-normal">
                  Toggle Enterprise Mode (for demo)
                </Label>
                <Switch
                  id="enterprise-mode"
                  checked={isEnterprise}
                  onCheckedChange={toggleVersion}
                />
              </div>
              <Button onClick={handleUpgrade} disabled={isEnterprise}>Upgrade to Enterprise</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
