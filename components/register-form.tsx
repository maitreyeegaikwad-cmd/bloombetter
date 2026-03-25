"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { register } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Spinner } from "@/components/ui/spinner";

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  disclaimer?: string;
}

export default function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [disclaimerChecked, setDisclaimerChecked] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const validateField = (field: string, value: string | boolean): string | undefined => {
    switch (field) {
      case "name":
        if (!value || (typeof value === "string" && value.trim() === "")) {
          return "Name is required";
        }
        break;
      case "email":
        if (!value || (typeof value === "string" && !value.includes("@"))) {
          return "Please enter a valid email address";
        }
        break;
      case "password":
        if (!value || (typeof value === "string" && value.length < 8)) {
          return "Password must be at least 8 characters";
        }
        break;
      case "confirmPassword":
        if (value !== password) {
          return "Passwords do not match";
        }
        break;
      case "disclaimer":
        if (!value) {
          return "You must acknowledge this to continue";
        }
        break;
    }
    return undefined;
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const value = field === "name" ? name 
      : field === "email" ? email 
      : field === "password" ? password 
      : field === "confirmPassword" ? confirmPassword 
      : disclaimerChecked;
    const error = validateField(field, value);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const validateAll = (): boolean => {
    const newErrors: FormErrors = {
      name: validateField("name", name),
      email: validateField("email", email),
      password: validateField("password", password),
      confirmPassword: validateField("confirmPassword", confirmPassword),
      disclaimer: validateField("disclaimer", disclaimerChecked),
    };
    setErrors(newErrors);
    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
      disclaimer: true,
    });
    return !Object.values(newErrors).some((error) => error !== undefined);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateAll()) {
      return;
    }

    setIsLoading(true);

    try {
      const data = await register(email, password, name);
      if (data.user) {
        router.push("/auth/login"); // account created, now log in
      } else {
        setErrors({ email: data.error || "Something went wrong" });
      }
    } catch (error) {
      setErrors({ email: "Network error. Please try again." });
    } finally {
      setIsLoading(false);
    }
  };

  const EyeIcon = () => (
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
  );

  const EyeOffIcon = () => (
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
  );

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
            Create your account
          </CardTitle>
          <CardDescription className="mt-2 text-[#6B5B8A]">
            Begin your journey with Bloom today
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup className="gap-4">
              {/* Name field */}
              <Field>
                <FieldLabel className="text-[#3D3356]">Name</FieldLabel>
                <Input
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (touched.name) {
                      setErrors((prev) => ({
                        ...prev,
                        name: validateField("name", e.target.value),
                      }));
                    }
                  }}
                  onBlur={() => handleBlur("name")}
                  className={`h-11 border-[#E8E0F5] bg-white focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20 ${
                    touched.name && errors.name ? "border-[#E8A0BF]" : ""
                  }`}
                />
                {touched.name && errors.name && (
                  <p className="mt-1.5 text-sm text-[#C77A9A]">{errors.name}</p>
                )}
              </Field>

              {/* Email field */}
              <Field>
                <FieldLabel className="text-[#3D3356]">Email address</FieldLabel>
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (touched.email) {
                      setErrors((prev) => ({
                        ...prev,
                        email: validateField("email", e.target.value),
                      }));
                    }
                  }}
                  onBlur={() => handleBlur("email")}
                  className={`h-11 border-[#E8E0F5] bg-white focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20 ${
                    touched.email && errors.email ? "border-[#E8A0BF]" : ""
                  }`}
                />
                {touched.email && errors.email && (
                  <p className="mt-1.5 text-sm text-[#C77A9A]">{errors.email}</p>
                )}
              </Field>

              {/* Password field */}
              <Field>
                <FieldLabel className="text-[#3D3356]">Password</FieldLabel>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="At least 8 characters"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (touched.password) {
                        setErrors((prev) => ({
                          ...prev,
                          password: validateField("password", e.target.value),
                        }));
                      }
                      // Also revalidate confirm password if it's been touched
                      if (touched.confirmPassword) {
                        setErrors((prev) => ({
                          ...prev,
                          confirmPassword: e.target.value !== confirmPassword ? "Passwords do not match" : undefined,
                        }));
                      }
                    }}
                    onBlur={() => handleBlur("password")}
                    className={`h-11 border-[#E8E0F5] bg-white pr-11 focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20 ${
                      touched.password && errors.password ? "border-[#E8A0BF]" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5B8A] transition-colors hover:text-[#5B4B8A]"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {touched.password && errors.password && (
                  <p className="mt-1.5 text-sm text-[#C77A9A]">{errors.password}</p>
                )}
              </Field>

              {/* Confirm password field */}
              <Field>
                <FieldLabel className="text-[#3D3356]">Confirm password</FieldLabel>
                <div className="relative">
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-enter your password"
                    value={confirmPassword}
                    onChange={(e) => {
                      setConfirmPassword(e.target.value);
                      if (touched.confirmPassword) {
                        setErrors((prev) => ({
                          ...prev,
                          confirmPassword: validateField("confirmPassword", e.target.value),
                        }));
                      }
                    }}
                    onBlur={() => handleBlur("confirmPassword")}
                    className={`h-11 border-[#E8E0F5] bg-white pr-11 focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20 ${
                      touched.confirmPassword && errors.confirmPassword ? "border-[#E8A0BF]" : ""
                    }`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B5B8A] transition-colors hover:text-[#5B4B8A]"
                    aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                  >
                    {showConfirmPassword ? <EyeOffIcon /> : <EyeIcon />}
                  </button>
                </div>
                {touched.confirmPassword && errors.confirmPassword && (
                  <p className="mt-1.5 text-sm text-[#C77A9A]">{errors.confirmPassword}</p>
                )}
              </Field>

              {/* Disclaimer checkbox */}
              <Field>
                <label className="flex cursor-pointer items-start gap-3">
                  <div className="relative mt-0.5">
                    <input
                      type="checkbox"
                      checked={disclaimerChecked}
                      onChange={(e) => {
                        setDisclaimerChecked(e.target.checked);
                        if (touched.disclaimer) {
                          setErrors((prev) => ({
                            ...prev,
                            disclaimer: validateField("disclaimer", e.target.checked),
                          }));
                        }
                      }}
                      onBlur={() => handleBlur("disclaimer")}
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded border-2 border-[#E8E0F5] bg-white transition-colors checked:border-[#5B4B8A] checked:bg-[#5B4B8A] focus:outline-none focus:ring-2 focus:ring-[#5B4B8A]/20 focus:ring-offset-0"
                    />
                    <svg
                      className="pointer-events-none absolute left-0.5 top-0.5 h-4 w-4 text-white opacity-0 transition-opacity peer-checked:opacity-100"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span className="text-sm leading-relaxed text-[#3D3356]">
                    I understand that BloomBetter is not a medical service and does not replace professional healthcare
                  </span>
                </label>
                {touched.disclaimer && errors.disclaimer && (
                  <p className="mt-1.5 text-sm text-[#C77A9A]">{errors.disclaimer}</p>
                )}
              </Field>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B4B8A] font-semibold text-white shadow-md shadow-[#5B4B8A]/20 transition-all duration-200 hover:bg-[#4A3D73] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? (
                  <>
                    <Spinner className="h-5 w-5" />
                    <span>Creating account...</span>
                  </>
                ) : (
                  "Create My Account"
                )}
              </button>

              {/* Sign in link */}
              <p className="text-center text-sm text-[#6B5B8A]">
                Already have an account?{" "}
                <Link
                  href="/auth/login"
                  className="font-medium text-[#5B4B8A] transition-colors hover:text-[#E8A0BF] hover:underline"
                >
                  Sign in
                </Link>
              </p>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
