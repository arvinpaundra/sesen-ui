'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import SesenLogo from '@/components/logo';
import { Eye, EyeOff, LoaderCircle } from 'lucide-react';
import { loginSchema, type LoginData } from '@/lib/schemas';
import { loginUser } from '@/lib/api';
import { useToast } from '@/hooks/use-toast';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const { mutate: performLogin, isPending } = useMutation({
    mutationFn: loginUser,
    onSuccess: () => {
      toast({
        title: 'Login Successful!',
        description: "Welcome back! You're being redirected to your dashboard.",
      });
      router.push('/dashboard');
    },
    onError: (error) => {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    },
  });

  const togglePasswordVisibility = () => setShowPassword(!showPassword);

  const onSubmit = (data: LoginData) => {
    performLogin(data);
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
      <div className="flex items-center justify-center py-12">
        <Link href="/" className="absolute left-8 top-8">
          <SesenLogo />
        </Link>
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold font-headline">
              Welcome{' '}
              <span className="relative inline-block">
                Back!
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 100 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 10C15.2119 3.93019 61.5067 -3.03816 99 6.5"
                    stroke="hsl(var(--secondary))"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="text-balance text-muted-foreground">
              The fun awaits! Sign in to manage your stream and celebrate your
              fans.
            </p>
          </div>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="streamer@example.com"
                        {...field}
                        disabled={isPending}
                      />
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
                      <Link
                        href="#"
                        className="ml-auto inline-block text-sm underline"
                      >
                        Forgot your password?
                      </Link>
                    </div>
                    <FormControl>
                      <div className="relative">
                        <Input
                          type={showPassword ? 'text' : 'password'}
                          placeholder="password123"
                          {...field}
                          disabled={isPending}
                        />
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="absolute top-0 right-0 h-full rounded-l-none border-y border-r border-transparent px-3 py-2 hover:border-input hover:bg-background"
                          onClick={togglePasswordVisibility}
                          disabled={isPending}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" aria-hidden="true" />
                          ) : (
                            <Eye className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span className="sr-only">
                            {showPassword ? 'Hide password' : 'Show password'}
                          </span>
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="w-full rounded-full"
                disabled={isPending}
              >
                {isPending && (
                  <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isPending ? 'Logging in...' : 'Login'}
              </Button>
            </form>
          </Form>

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                OR
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            className="w-full rounded-full hover:bg-muted"
            disabled={isPending}
          >
            Login with Google
          </Button>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
      <div className="hidden lg:block relative">
        <div className="absolute inset-0 -z-10 bg-primary/10">
          <div className="absolute top-[-10rem] left-[-10rem] h-[20rem] w-[20rem] rounded-full bg-primary/20 blur-3xl" />
          <div className="absolute bottom-[-5rem] right-[-5rem] h-[20rem] w-[20rem] rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute bottom-[-15rem] left-[15rem] h-[20rem] w-[20rem] rounded-full bg-accent/20 blur-3xl" />
        </div>
        <div className="flex items-center justify-center h-full">
          <Image
            src="https://placehold.co/600x400.png"
            alt="Image"
            width="1280"
            height="800"
            className="h-[400px] w-[600px] object-cover rounded-xl shadow-2xl"
            data-ai-hint="streamer setup"
          />
        </div>
      </div>
    </div>
  );
}
