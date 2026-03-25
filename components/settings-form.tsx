"use client";

import { useState } from "react";
import Link from "next/link";
import { updateProfile } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Switch } from "@/components/ui/switch";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/hooks/use-toast";

export default function SettingsForm() {
  // Section 1 - About You
  const [name, setName] = useState("Sarah");
  const [babyName, setBabyName] = useState("");
  const [babyDob, setBabyDob] = useState("");

  // Section 2 - Morning Check-In
  const [checkInTime, setCheckInTime] = useState("08:00");
  const [emailOptIn, setEmailOptIn] = useState(true);

  // Form state
  const [isLoading, setIsLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const data = await updateProfile({
        name,
        babyName,
        babyDob,
        checkInTime: `${checkInTime}:00`, // convert "08:30" to "08:30:00"
      });
      if (data.message) {
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
      }
    } catch (error) {
      console.error("Failed to update profile:", error);
      toast({
        title: "Error",
        description: "Failed to save your preferences. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F4FF] px-4 py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Success Toast */}
        {showToast && (
          <div className="mb-6 rounded-lg bg-[#A8D5BA] border border-[#8BC4A4] p-4 text-[#2D4A3E]">
            <div className="flex items-center gap-2">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              <span className="font-medium">Saved!</span>
              <span>Your preferences have been updated.</span>
            </div>
          </div>
        )}

        {/* Page Header */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-2xl font-bold text-[#5B4B8A] md:text-3xl">
            Your Profile & Preferences
          </h1>
          <div className="mx-auto mt-2 h-1 w-32 rounded-full bg-gradient-to-r from-[#5B4B8A] to-[#E8A0BF] md:mx-0" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1 - About You */}
          <Card className="border-0 bg-white shadow-lg shadow-[#5B4B8A]/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-[#5B4B8A]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                About You
              </CardTitle>
              <CardDescription className="text-[#6B5B8A]">
                Help Bloom get to know you better
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup className="gap-4">
                <Field>
                  <FieldLabel className="text-[#3D3356]">Name</FieldLabel>
                  <Input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="h-11 border-[#E8E0F5] bg-white focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20"
                  />
                </Field>

                <Field>
                  <FieldLabel className="text-[#3D3356]">
                    Baby&apos;s name
                    <span className="ml-2 text-xs font-normal text-[#6B5B8A]">(optional)</span>
                  </FieldLabel>
                  <Input
                    type="text"
                    placeholder="Your little one's name"
                    value={babyName}
                    onChange={(e) => setBabyName(e.target.value)}
                    className="h-11 border-[#E8E0F5] bg-white focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20"
                  />
                </Field>

                <Field>
                  <FieldLabel className="text-[#3D3356]">
                    Baby&apos;s date of birth
                    <span className="ml-2 text-xs font-normal text-[#6B5B8A]">(optional)</span>
                  </FieldLabel>
                  <Input
                    type="date"
                    value={babyDob}
                    onChange={(e) => setBabyDob(e.target.value)}
                    className="h-11 border-[#E8E0F5] bg-white focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20"
                  />
                </Field>
              </FieldGroup>
            </CardContent>
          </Card>

          {/* Section 2 - Morning Check-In */}
          <Card className="border-0 bg-white shadow-lg shadow-[#5B4B8A]/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-[#5B4B8A]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Morning Check-In
              </CardTitle>
              <CardDescription className="text-[#6B5B8A]">
                Bloom will send you a gentle morning message at this time each day
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FieldGroup className="gap-5">
                <Field>
                  <FieldLabel className="text-[#3D3356]">
                    Preferred check-in time
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      type="time"
                      value={checkInTime}
                      onChange={(e) => setCheckInTime(e.target.value)}
                      className="h-11 border-[#E8E0F5] bg-white pl-10 focus-visible:border-[#5B4B8A] focus-visible:ring-[#5B4B8A]/20"
                    />
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#6B5B8A]"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    </svg>
                  </div>
                </Field>

                <div className="flex items-center justify-between rounded-lg bg-[#F8F4FF] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8A0BF]/20">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        className="h-5 w-5 text-[#E8A0BF]"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="2" y="4" width="20" height="16" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-medium text-[#3D3356]">Email notifications</p>
                      <p className="text-sm text-[#6B5B8A]">
                        Receive your morning check-in via email
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={emailOptIn}
                    onCheckedChange={setEmailOptIn}
                    className="data-[state=checked]:bg-[#5B4B8A] data-[state=unchecked]:bg-[#E8E0F5]"
                  />
                </div>
              </FieldGroup>
            </CardContent>
          </Card>

          {/* Section 3 - About BloomBetter */}
          <Card className="border-0 bg-white shadow-lg shadow-[#5B4B8A]/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg text-[#5B4B8A]">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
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
                About BloomBetter
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-start gap-3 rounded-lg border border-[#E8E0F5] bg-[#F8F4FF]/50 p-4">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#6B5B8A]"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                  </svg>
                  <p className="text-sm leading-relaxed text-[#3D3356]">
                    BloomBetter is not a medical service. While we provide supportive 
                    resources and a caring AI companion, we are not a replacement for 
                    professional healthcare or therapy.
                  </p>
                </div>

                <Link
                  href="/resources"
                  className="group flex items-center gap-2 text-sm font-medium text-[#5B4B8A] transition-colors hover:text-[#E8A0BF]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-4 w-4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                  View our Crisis Resources
                  <span className="transition-transform group-hover:translate-x-1">
                    &rarr;
                  </span>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-center md:justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#5B4B8A] px-8 font-semibold text-white shadow-md shadow-[#5B4B8A]/20 transition-all duration-200 hover:bg-[#4A3D73] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 md:w-auto"
            >
              {isLoading ? (
                <>
                  <Spinner className="h-5 w-5" />
                  <span>Saving...</span>
                </>
              ) : (
                "Save My Preferences"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
