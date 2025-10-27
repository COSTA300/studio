"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Gmail, LinkedIn, Outlook } from "@/components/auth/social-icons";
import { useAuth, useFirestore } from "@/firebase";
import { createUserWithEmailAndPassword, GoogleAuthProvider, OAuthProvider, signInWithPopup } from "firebase/auth";
import { useToast } from "@/hooks/use-toast";
import { doc } from "firebase/firestore";
import { setDocumentNonBlocking } from "@/firebase/non-blocking-updates";

const formSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z.string().min(8, { message: "Password must be at least 8 characters." }),
  accountType: z.enum(["personal", "enterprise"], {
    required_error: "You need to select an account type.",
  }),
});

export function SignupForm() {
    const router = useRouter();
    const auth = useAuth();
    const firestore = useFirestore();
    const { toast } = useToast();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: { name: "", email: "", password: "", accountType: "personal" },
    });

    async function onSubmit(values: z.infer<typeof formSchema>) {
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, values.email, values.password);
            const user = userCredential.user;
            
            const userProfileRef = doc(firestore, `users/${user.uid}/userProfile`, 'main');
            
            const profileData = {
                id: user.uid,
                firstName: values.name.split(' ')[0],
                lastName: values.name.split(' ').slice(1).join(' ') || '',
                email: values.email,
                currencyPreference: 'ZAR',
                notificationPreferences: 'daily',
                accountType: values.accountType,
            };
            
            setDocumentNonBlocking(userProfileRef, profileData, { merge: true });

            router.push("/dashboard");
        } catch (error: any) {
             toast({
                variant: "destructive",
                title: "Sign Up Failed",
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
          const accountType = form.getValues("accountType");

          const profileData = {
              id: user.uid,
              firstName: user.displayName?.split(' ')[0] || '',
              lastName: user.displayName?.split(' ').slice(1).join(' ') || '',
              email: user.email,
              currencyPreference: 'ZAR',
              notificationPreferences: 'daily',
              accountType: accountType,
          };

          setDocumentNonBlocking(userProfileRef, profileData, { merge: true });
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
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input placeholder="John Doe" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="accountType"
            render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Account Type</FormLabel>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                    className="flex space-x-4"
                  >
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="personal" />
                      </FormControl>
                      <FormLabel className="font-normal">Personal</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-2 space-y-0">
                      <FormControl>
                        <RadioGroupItem value="enterprise" />
                      </FormControl>
                      <FormLabel className="font-normal">Enterprise</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
              Create Account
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
