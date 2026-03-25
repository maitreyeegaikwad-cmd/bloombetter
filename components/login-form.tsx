"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { login } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";

export default function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const data = await login(email, password);
      if (data.session?.access_token) {
        router.push("/chat"); // token is saved automatically by the login function
      } else {
        setError(data.error || "Invalid email or password");
      }
    } catch (error) {
      setError("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F4FF] px-4 py-12">
      <Card className="w-full max-w-[420px] border-0 bg-white shadow-lg shadow-[#5B4B8A]/5">
        <CardHeader className="text-center">
          {/* Small bloom icon */}
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#F8F4FF]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="h-6 w-6"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2C12 2 14.5 5.5 14.5 8.5C14.5 10.5 13.5 12 12 12C10.5 12 9.5 10.5 9.5 8.5C9.5 5.5 12 2 12 2Z"
                fill="#E8A0BF"
              />
              <path
                d="M12 12C12 12 15.5 13 17.5 15C19 16.5 19 18.5 17.5 19.5C16 20.5 14 19.5 12 18C10 19.5 8 20.5 6.5 19.5C5 18.5 5 16.5 6.5 15C8.5 13 12 12 12 12Z"
                fill="#A8D5BA"
              />
              <path
                d="M12 12V22"
                stroke="#5B4B8A"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <CardTitle className="text-2xl font-bold text-[#5B4B8A]">
            Welcome back
          </CardTitle>
          <CardDescription className="mt-2 text-[#6B5B8A]">
            Bloom is here whenever you need her
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup className="gap-5">
              {/* Error message */}
              {error && (
                <div className="rounded-lg bg-[#E8A0BF]/10 px-4 py-3 text-sm text-[#C77A9A]">
                  <div className="flex items-center gap-2">
                    <svg
                      className="h-4 w-4 flex-shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>{error}</span>
                  </div>
                </div>
              )}

              {/* Email field */}
              <Field>
                <FieldLabel className="text-[#3D3356]">Email address</FieldLabel>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 border-[#E8E0F5] bg-white focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20"
                />
              </Field>

              {/* Password field */}
              <Field>
                <FieldLabel className="text-[#3D3356]">Password</FieldLabel>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="h-11 border-[#E8E0F5] bg-white pr-11 focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5B8A] transition-colors hover:text-[#5B4B8A]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? (
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                        <line x1="1" y1="1" x2="23" y2="23" />
                      </svg>
                    ) : (
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>
              </Field>

              {/* Forgot password link */}
              <div className="text-right">
                <Link
                  href="/auth/forgot-password"
                  className="text-sm text-[#6B5B8A] transition-colors hover:text-[#5B4B8A] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B4B8A] font-semibold text-white shadow-md shadow-[#5B4B8A]/20 transition-all duration-200 hover:bg-[#4A3D73] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Spinner className="h-5 w-5" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  "Sign In"
                )}
              </button>

              {/* Sign up link */}
              <p className="text-center text-sm text-[#6B5B8A]">
                {"Don't have an account? "}
                <Link
                  href="/auth/register"
                  className="font-medium text-[#5B4B8A] transition-colors hover:text-[#E8A0BF] hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
