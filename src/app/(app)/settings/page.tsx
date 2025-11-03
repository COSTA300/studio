
"use client";

import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useVersion } from "@/lib/hooks/use-version.tsx";
import { useRouter } from "next/navigation";
import { useDoc, useFirestore, useUser, useMemoFirebase } from "@/firebase";
import { doc } from 'firebase/firestore';
import { Skeleton } from "@/components/ui/skeleton";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";

type UserProfile = {
  firstName?: string;
  lastName?: string;
  email?: string;
  businessName?: string;
  businessRegistration?: string;
  companySize?: string;
};

export default function SettingsPage() {
  const { isEnterprise, isLoading: isVersionLoading } = useVersion();
  const router = useRouter();
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const userProfileRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(firestore, `users/${user.uid}/userProfile`, 'main');
  }, [firestore, user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  const handleUpgrade = () => {
    router.push('/payment');
  };

  const handleSaveChanges = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!userProfileRef) return;

    const formData = new FormData(event.currentTarget);
    const updatedData: Partial<UserProfile> = {
      firstName: formData.get('firstName') as string,
      lastName: formData.get('lastName') as string,
    };
    
    if (isEnterprise) {
      updatedData.businessName = formData.get('businessName') as string;
      updatedData.businessRegistration = formData.get('businessRegistration') as string;
    }

    setDocumentNonBlocking(userProfileRef, updatedData, { merge: true });
    toast({ title: "Changes Saved", description: "Your profile has been updated." });
  };
  
  const isLoading = isVersionLoading || isProfileLoading;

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
            <form onSubmit={handleSaveChanges}>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>Update your personal details.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoading ? (
                  <>
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </>
                ) : (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" name="firstName" defaultValue={userProfile?.firstName || ''} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" name="lastName" defaultValue={userProfile?.lastName || ''} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" type="email" defaultValue={userProfile?.email || ''} disabled />
                    </div>
                  </>
                )}
                <Button type="submit" disabled={isLoading}>Save Changes</Button>
              </CardContent>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="business">
          <Card>
             <form onSubmit={handleSaveChanges}>
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>Manage your business details for invoicing.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoading ? (
                   <>
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                  </>
                ) : isEnterprise ? (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business Name</Label>
                      <Input id="businessName" name="businessName" defaultValue={userProfile?.businessName || ''} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="businessRegistration">Business Registration</Label>
                      <Input id="businessRegistration" name="businessRegistration" defaultValue={userProfile?.businessRegistration || ''} />
                    </div>
                     <div className="space-y-2">
                      <Label htmlFor="companySize">Company Size</Label>
                      <Input id="companySize" name="companySize" defaultValue={userProfile?.companySize || ''} disabled />
                    </div>
                    <Button type="submit">Save Changes</Button>
                  </>
                ) : (
                  <div className="text-center text-muted-foreground py-12">
                    <p>This feature is available for Enterprise accounts.</p>
                    <Button variant="link" onClick={handleUpgrade}>Upgrade Now</Button>
                  </div>
                )}
              </CardContent>
            </form>
          </Card>
        </TabsContent>

        <TabsContent value="subscription">
          <Card>
            <CardHeader>
              <CardTitle>Subscription Plan</CardTitle>
              {isLoading ? (
                 <Skeleton className="h-5 w-48" />
              ) : (
                <CardDescription>You are currently on the <span className="font-bold text-primary">{isEnterprise ? "Enterprise" : "Personal"}</span> plan.</CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading ? (
                <Skeleton className="h-20 w-full" />
              ) : (
                <div className="rounded-lg border p-4 space-y-2">
                  <h4 className="font-semibold">Current Plan: {isEnterprise ? "Enterprise" : "Personal"}</h4>
                  <p className="text-sm text-muted-foreground">
                    {isEnterprise 
                      ? "Full access to all features including AI predictions and data downloads." 
                      : "Basic access for personal financial tracking."}
                  </p>
                </div>
              )}
              <Button onClick={handleUpgrade} disabled={isEnterprise || isLoading}>
                {isEnterprise ? 'You are on the top plan' : 'Upgrade to Enterprise'}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
