"use client";

import Link from "next/link";
import Navbar from "@/components/navbar";

export default function ResourcesPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#F8F4FF] py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Page Title */}
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-[#5B4B8A] mb-3">
              You Are Not Alone — Help Is Here
            </h1>
            <div className="w-24 h-1 bg-[#E8A0BF] mx-auto rounded-full" />
          </div>

          {/* SECTION 1 — Crisis Support */}
          <section className="mb-10">
            <div className="bg-[#FCE4EC] border-2 border-[#E8A0BF] rounded-2xl p-6 sm:p-8 shadow-md">
              <h2 className="text-2xl sm:text-3xl font-bold text-[#5B4B8A] mb-6 text-center">
                Need Immediate Help?
              </h2>
              
              <div className="space-y-6">
                {/* PSI Helpline */}
                <div className="bg-white/70 rounded-xl p-5 text-center">
                  <p className="text-[#5B4B8A] font-semibold mb-2">
                    PSI Postpartum Support Helpline
                  </p>
                  <a 
                    href="tel:1-800-944-4773"
                    className="text-2xl sm:text-3xl font-bold text-[#5B4B8A] hover:text-[#E8A0BF] transition-colors"
                  >
                    1-800-944-4773
                  </a>
                  <p className="text-sm text-[#6B5B8A] mt-2">
                    Call or text, available 24/7
                  </p>
                </div>

                {/* Crisis Text Line */}
                <div className="bg-white/70 rounded-xl p-5 text-center">
                  <p className="text-[#5B4B8A] font-semibold mb-2">
                    Crisis Text Line
                  </p>
                  <p className="text-2xl sm:text-3xl font-bold text-[#5B4B8A]">
                    Text HOME to 741741
                  </p>
                  <p className="text-sm text-[#6B5B8A] mt-2">
                    Free, available 24/7
                  </p>
                </div>

                {/* Emergency */}
                <div className="bg-white/70 rounded-xl p-5 text-center">
                  <p className="text-[#5B4B8A] font-semibold mb-2">
                    Emergency
                  </p>
                  <a 
                    href="tel:911"
                    className="text-2xl sm:text-3xl font-bold text-[#5B4B8A] hover:text-[#E8A0BF] transition-colors"
                  >
                    Call 911
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* SECTION 2 — Find a Therapist */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#5B4B8A] mb-4">
              Find a Therapist
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="https://www.psychologytoday.com/us/therapists"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md hover:border-[#E8A0BF] transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#A8D5BA]/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#5B4B8A] group-hover:text-[#E8A0BF] transition-colors">
                    Psychology Today
                  </h3>
                </div>
                <p className="text-sm text-[#6B5B8A]">
                  Search for therapists specializing in postpartum and maternal mental health.
                </p>
                <p className="text-xs text-[#A8D5BA] mt-2 font-medium">
                  psychologytoday.com/us/therapists
                </p>
              </a>

              <a
                href="https://openpathcollective.org"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md hover:border-[#E8A0BF] transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#E8A0BF]/30 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#5B4B8A] group-hover:text-[#E8A0BF] transition-colors">
                    Open Path Collective
                  </h3>
                </div>
                <p className="text-sm text-[#6B5B8A]">
                  Affordable therapy sessions with licensed mental health professionals.
                </p>
                <p className="text-xs text-[#A8D5BA] mt-2 font-medium">
                  openpathcollective.org
                </p>
              </a>
            </div>
          </section>

          {/* SECTION 3 — Community Support */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#5B4B8A] mb-4">
              Community Support
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <a
                href="https://www.postpartum.net"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md hover:border-[#E8A0BF] transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#5B4B8A]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#5B4B8A] group-hover:text-[#E8A0BF] transition-colors">
                    PSI Online Support Groups
                  </h3>
                </div>
                <p className="text-sm text-[#6B5B8A]">
                  Free weekly Zoom groups led by trained facilitators. Connect with other mothers who understand.
                </p>
                <p className="text-xs text-[#A8D5BA] mt-2 font-medium">
                  postpartum.net
                </p>
              </a>

              <a
                href="https://www.postpartum.net"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md hover:border-[#E8A0BF] transition-all group"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-[#5B4B8A]/10 flex items-center justify-center">
                    <svg className="w-5 h-5 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="font-semibold text-[#5B4B8A] group-hover:text-[#E8A0BF] transition-colors">
                    Postpartum Support International
                  </h3>
                </div>
                <p className="text-sm text-[#6B5B8A]">
                  Resources, research, and support for perinatal mental health worldwide.
                </p>
                <p className="text-xs text-[#A8D5BA] mt-2 font-medium">
                  postpartum.net
                </p>
              </a>
            </div>
          </section>

          {/* SECTION 4 — Learning & Reading */}
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-[#5B4B8A] mb-4">
              Learning & Reading
            </h2>
            <div className="grid gap-4">
              <div className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#5B4B8A]/10 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#5B4B8A] mb-1">
                      Understanding Postpartum Depression: A Guide for New Mothers
                    </h3>
                    <p className="text-sm text-[#6B5B8A]">
                      A comprehensive overview of PPD symptoms, causes, and treatment options written in clear, compassionate language for mothers who may be experiencing these challenges.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#E8A0BF]/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#5B4B8A] mb-1">
                      What Your Partner Should Know About PPD
                    </h3>
                    <p className="text-sm text-[#6B5B8A]">
                      A helpful guide for partners and family members on how to recognize signs of postpartum depression and provide meaningful, supportive care during recovery.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white border border-[#E8E0F5] rounded-xl p-5 shadow-sm hover:shadow-md transition-all">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#A8D5BA]/30 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-[#5B4B8A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#5B4B8A] mb-1">
                      The Difference Between Baby Blues and Postpartum Depression
                    </h3>
                    <p className="text-sm text-[#6B5B8A]">
                      Learn to distinguish between the common, short-lived baby blues and more persistent postpartum depression, and understand when it may be time to seek additional support.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Note */}
          <footer className="text-center mt-12 pb-8">
            <p className="text-xs text-[#6B5B8A]">
              BloomBetter does not endorse any specific therapist or provider.
              <br />
              Always verify credentials independently.
            </p>
            <Link 
              href="/"
              className="inline-block mt-6 text-sm text-[#5B4B8A] hover:text-[#E8A0BF] transition-colors underline underline-offset-2"
            >
              Return to Home
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
