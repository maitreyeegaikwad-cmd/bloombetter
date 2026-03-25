"use client"
export default function Hero() {
  return (
    <section className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-[#F0EBF8] opacity-80" />
      
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex min-h-screen flex-col items-center justify-center lg:flex-row lg:gap-12">
          {/* Left Content */}
          <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left py-12 lg:py-0">
            {/* Small decorative element */}
            <div className="mb-6 flex items-center gap-2">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="text-sm font-medium tracking-wide text-muted-foreground">
                Compassionate Postpartum Support
              </span>
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-secondary" />
            </div>

            {/* Headline */}
            <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              <span className="block">You are not alone.</span>
              <span className="mt-2 block text-primary">
                Support is here.
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Gentle support, helpful tools, and a safe space for every step of your postpartum journey.
            </p>

            {/* CTA Button */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center">
              <button
                onClick={() => window.location.href = '/chat'}
                  className="group inline-flex items-center gap-3 rounded-full bg-primary px-8 py-4 text-lg font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-[#4A3D73] hover:shadow-xl hover:shadow-primary/30 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
              >
                <span>Chat with Bloom</span>
                <svg 
                  className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" 
                  />
                </svg>
              </button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 lg:justify-start">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg className="h-5 w-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Available 24/7</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg className="h-5 w-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Private & Safe</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <svg className="h-5 w-5 text-secondary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Judgment-free</span>
              </div>
            </div>
          </div>

          {/* Right Illustration Area */}
          <div className="relative flex flex-1 items-center justify-center py-12 lg:py-0">
            {/* Abstract blob shapes */}
            <div className="relative h-[300px] w-[300px] sm:h-[400px] sm:w-[400px] lg:h-[500px] lg:w-[500px]">
              {/* Large main blob - lavender */}
              <svg
                className="absolute inset-0 h-full w-full animate-pulse"
                viewBox="0 0 400 400"
                fill="none"
                style={{ animationDuration: '6s' }}
              >
                <path
                  d="M200 50C280 50 340 100 350 180C360 260 320 340 240 360C160 380 80 340 50 260C20 180 60 90 140 60C170 50 185 50 200 50Z"
                  fill="#5B4B8A"
                  fillOpacity="0.15"
                />
              </svg>

              {/* Secondary blob - pink accent */}
              <svg
                className="absolute -right-8 -top-8 h-48 w-48 animate-pulse sm:h-56 sm:w-56"
                viewBox="0 0 200 200"
                fill="none"
                style={{ animationDuration: '5s', animationDelay: '1s' }}
              >
                <ellipse
                  cx="100"
                  cy="100"
                  rx="80"
                  ry="70"
                  fill="#E8A0BF"
                  fillOpacity="0.3"
                  transform="rotate(-15 100 100)"
                />
              </svg>

              {/* Tertiary blob - mint green */}
              <svg
                className="absolute -bottom-4 -left-4 h-40 w-40 animate-pulse sm:h-48 sm:w-48"
                viewBox="0 0 200 200"
                fill="none"
                style={{ animationDuration: '7s', animationDelay: '2s' }}
              >
                <ellipse
                  cx="100"
                  cy="100"
                  rx="70"
                  ry="60"
                  fill="#A8D5BA"
                  fillOpacity="0.4"
                  transform="rotate(30 100 100)"
                />
              </svg>

              {/* Center flower/bloom icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  {/* Soft glow behind */}
                  <div className="absolute inset-0 rounded-full bg-primary/10 blur-3xl" />
                  
                  {/* Flower illustration */}
                  <svg
                    className="relative h-32 w-32 sm:h-40 sm:w-40 lg:h-48 lg:w-48"
                    viewBox="0 0 100 100"
                    fill="none"
                  >
                    {/* Petals */}
                    <ellipse cx="50" cy="30" rx="12" ry="18" fill="#E8A0BF" fillOpacity="0.8" />
                    <ellipse cx="50" cy="70" rx="12" ry="18" fill="#E8A0BF" fillOpacity="0.8" />
                    <ellipse cx="30" cy="50" rx="18" ry="12" fill="#E8A0BF" fillOpacity="0.8" />
                    <ellipse cx="70" cy="50" rx="18" ry="12" fill="#E8A0BF" fillOpacity="0.8" />
                    {/* Diagonal petals */}
                    <ellipse cx="35" cy="35" rx="10" ry="15" fill="#A8D5BA" fillOpacity="0.7" transform="rotate(-45 35 35)" />
                    <ellipse cx="65" cy="35" rx="10" ry="15" fill="#A8D5BA" fillOpacity="0.7" transform="rotate(45 65 35)" />
                    <ellipse cx="35" cy="65" rx="10" ry="15" fill="#A8D5BA" fillOpacity="0.7" transform="rotate(45 35 65)" />
                    <ellipse cx="65" cy="65" rx="10" ry="15" fill="#A8D5BA" fillOpacity="0.7" transform="rotate(-45 65 65)" />
                    {/* Center */}
                    <circle cx="50" cy="50" r="14" fill="#5B4B8A" />
                    <circle cx="50" cy="50" r="8" fill="#F8F4FF" />
                  </svg>
                </div>
              </div>

              {/* Small decorative dots */}
              <div className="absolute right-12 top-20 h-3 w-3 rounded-full bg-accent opacity-60" />
              <div className="absolute bottom-24 left-16 h-2 w-2 rounded-full bg-secondary opacity-70" />
              <div className="absolute right-24 bottom-32 h-2.5 w-2.5 rounded-full bg-primary opacity-40" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom decorative wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full text-[#F0EBF8]"
          viewBox="0 0 1440 100"
          fill="currentColor"
          preserveAspectRatio="none"
        >
          <path d="M0,50 C360,100 720,0 1080,50 C1260,75 1350,75 1440,50 L1440,100 L0,100 Z" />
        </svg>
      </div>
   <div className="mx-auto mt-20 max-w-6xl px-6">
  <div className="mb-10 text-center">
    <h2 className="text-3xl md:text-4xl font-serif text-[#352F3E] mb-3">
      Support that actually feels like support
    </h2>
    <p className="text-[#7A7186] text-lg">
      Built to feel gentle, helpful, and human.
    </p>
  </div>

  <div className="grid gap-6 md:grid-cols-3">
    <div className="rounded-3xl border border-[#E6DDF2] bg-white p-6 shadow-sm">
      <div className="mb-4 text-3xl">🌿</div>
      <h3 className="mb-2 text-xl font-semibold text-[#352F3E]">
        Talk to Someone
      </h3>
      <p className="text-[#7A7186]">
        Compassionate support when you need a safe place to talk, breathe, and feel heard.
      </p>
    </div>
    
    <div className="rounded-3xl border border-[#E6DDF2] bg-white p-6 shadow-sm">
      <div className="mb-4 text-3xl">☀️</div>
      <h3 className="mb-2 text-xl font-semibold text-[#352F3E]">
        Daily Check-Ins
      </h3>
      <p className="text-[#7A7186]">
        Gentle tools to notice your mood, your progress, and the small wins that matter.
      </p>
    </div>

    <div className="rounded-3xl border border-[#E6DDF2] bg-white p-6 shadow-sm">
      <div className="mb-4 text-3xl">💜</div>
      <h3 className="mb-2 text-xl font-semibold text-[#352F3E]">
        Community & Resources
      </h3>
      <p className="text-[#7A7186]">
        Explore helpful resources, calming activities, and support that reminds you you’re not alone.
      </p>
    </div>
  </div>
</div> 
    </section>
  );
}
