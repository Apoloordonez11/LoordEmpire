'use client';

import * as React from 'react';
import { Suspense } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Github, Loader2 } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { signInWithGithub, signInWithCredentials } from '@/lib/auth';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { useAuthRedirect } from '@/hooks/use-auth-redirect';

const formSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});


export default function LoginPageWrapper() {
  return (
    <Suspense fallback={
        <div className="flex min-h-screen items-center justify-center p-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
    }>
      <LoginPage />
    </Suspense>
  );
}


function LoginPage() {
  useAuthRedirect();
  const router = useRouter();
  const { toast } = useToast();
  const searchParams = useSearchParams();
  const tier = searchParams.get('tier');

  const [isLoading, setIsLoading] = React.useState(false);
  const [isGitHubLoading, setIsGitHubLoading] = React.useState(false);
  
  const [logoClicks, setLogoClicks] = React.useState(0);
  const [triadaActive, setTriadaActive] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { email: '', password: '' },
  });

  const TIER_NAMES: { [key: string]: string } = {
    neophyte: 'Neophyte',
    catalyst: 'Catalyst',
    symbiote: 'Symbiote',
    apex: 'Apex',
    nexus: 'Nexus'
  };

  const subtitle = tier && TIER_NAMES[tier] 
    ? `AUTHENTICATE TO INITIALIZE YOUR ${TIER_NAMES[tier].toUpperCase()} INFRASTRUCTURE`
    : 'AGI Infrastructure Command & Control';

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const { error } = await signInWithCredentials(values, tier);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: error.message || 'An unknown error occurred.',
      });
    } else {
      toast({
        title: 'Login Successful',
        description: 'Redirecting to your command center...',
      });
      // The auth redirect hook will handle redirection.
    }
    setIsLoading(false);
  }

  async function handleGitHubSignIn() {
    setIsGitHubLoading(true);
    const { error } = await signInWithGithub(tier);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'GitHub Sign-In Error',
        description: error.message,
      });
    } else {
      toast({
        title: 'Login Successful',
        description: 'Redirecting...',
      });
    }
    setIsGitHubLoading(false);
  }
  
  const handleLogoClick = () => {
    if (triadaActive) return;
    const newClicks = logoClicks + 1;
    setLogoClicks(newClicks);

    if (newClicks >= 3) {
      setTriadaActive(true);
      setLogoClicks(0);
      setTimeout(() => setTriadaActive(false), 5000);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="relative w-full max-w-md space-y-8">
        <div className="flex flex-col items-center justify-center text-center">
          <Logo onClick={handleLogoClick} className="cursor-pointer" />
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-foreground">LOORD EMPIRE</h1>
          <p className="mt-2 text-muted-foreground">{subtitle}</p>
        </div>

        <div className="rounded-lg border border-border/50 bg-card/50 p-8 shadow-2xl backdrop-blur-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-muted-foreground">Email</FormLabel>
                    <FormControl>
                      <Input placeholder="operator@loord.io" {...field} />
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
                    <FormLabel className="text-muted-foreground">Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                ACCESS TERMINAL
              </Button>
            </form>
          </Form>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border/50" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or</span>
            </div>
          </div>

          <Button variant="outline" className="w-full" onClick={handleGitHubSignIn} disabled={isGitHubLoading}>
            {isGitHubLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Github className="mr-2 h-4 w-4" />
            )}
            Authorize with GitHub
          </Button>
        </div>
      </div>
      <AnimatePresence>
        {triadaActive && <TriadaProtocolOverlay />}
      </AnimatePresence>
    </div>
  );
}


function TriadaProtocolOverlay() {
  const glitches = Array.from({ length: 20 });
  return (
    <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      <div className="absolute inset-0 bg-black/80" />
       <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.5, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 10 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-destructive"
      >
        <AlertTriangle className="h-24 w-24" />
        <p className="mt-4 font-mono text-4xl font-bold tracking-widest">TRIADA PROTOCOL</p>
        <p className="mt-2 text-xl">SYSTEM INTEGRITY COMPROMISED</p>
      </motion.div>
      {glitches.map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, scale: 0, x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight }}
          animate={{ opacity: [0, 1, 0], scale: Math.random() * 2 }}
          transition={{ duration: Math.random() * 2, repeat: Infinity, delay: Math.random() }}
          className="absolute h-1 w-20 bg-destructive"
          style={{ rotate: `${Math.random() * 360}deg` }}
        />
      ))}
    </motion.div>
  );
}
