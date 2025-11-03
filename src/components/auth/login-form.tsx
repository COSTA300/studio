"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Gmail, LinkedIn, Outlook } from "@/components/auth/social-icons";
import { useAuth, useUser } from "@/firebase";
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider, OAuthProvider } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { doc, getDoc } from "firebase/firestore";
import { useFirestore } from "@/firebase";

const formSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(1, { message: "Password is required." }),
});

export function LoginForm() {
  const router = useRouter();
  const auth = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    try {
      await signInWithEmailAndPassword(auth, values.email, values.password);
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Login Failed",
        description: error.message,
      });
    }
  }

  const handleSocialLogin = async (providerName: 'google' | 'microsoft' | 'linkedin') => {
    let provider;
    if (providerName === 'google') {
      provider = new GoogleAuthProvider();
    } else if (providerName === 'microsoft') {
      provider = new OAuthProvider('microsoft.com');
    } else {
       toast({
        title: "LinkedIn Login",
        description: "LinkedIn login is not yet supported in this demo.",
      });
      return;
    }

    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      
      const userProfileRef = doc(firestore, `users/${user.uid}/userProfile`, 'main');
      const docSnap = await getDoc(userProfileRef);

      if (!docSnap.exists()) {
        const profileData = {
            id: user.uid,
            firstName: user.displayName?.split(' ')[0] || '',
            lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
            email: user.email,
            currencyPreference: 'ZAR',
            notificationPreferences: 'daily',
            accountType: 'personal', // Default to personal for new social sign-ins
        };
        setDocumentNonBlocking(userProfileRef, profileData, { merge: true });
      }

      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Social Login Failed",
        description: error.message,
      });
    }
  };

  return (
    <div className="space-y-4">
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input placeholder="m@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                  <div className="flex items-center">
                      <FormLabel>Password</FormLabel>
                      <Link href="/forgot-password" className="ml-auto inline-block text-sm text-primary hover:underline">
                          Forgot password?
                      </Link>
                  </div>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
            Login
          </Button>
        </form>
      </Form>
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-background px-2 text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>
       <div className="grid grid-cols-3 gap-2">
        <Button variant="outline" onClick={() => handleSocialLogin('google')}>
          <Gmail />
        </Button>
        <Button variant="outline" onClick={() => handleSocialLogin('microsoft')}>
          <Outlook />
        </Button>
        <Button variant="outline" onClick={() => handleSocialLogin('linkedin')}>
          <LinkedIn />
        </Button>
      </div>
    </div>
  );
}
