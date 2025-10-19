"use client"

import { useNavigate } from "react-router-dom"
import {
  Bot,
  Sparkles,
  Shield,
  Zap,
  Users,
  Scale,
  HeadphonesIcon,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Brain,
  Lock,
} from "lucide-react"

export default function LandingPage() {
  const navigate = useNavigate()

  const handleGetStarted = () => {
    navigate("/chat")
  }

  const personas = [
    {
      icon: Users,
      title: "HR Assistant",
      description: "Expert guidance on policies, benefits, and employee relations",
      color: "text-blue-500",
      bgColor: "bg-blue-500/10",
    },
    {
      icon: Scale,
      title: "Legal Advisor",
      description: "Compliance support and legal documentation assistance",
      color: "text-purple-500",
      bgColor: "bg-purple-500/10",
    },
    {
      icon: HeadphonesIcon,
      title: "L1 Support",
      description: "First-line technical support and troubleshooting",
      color: "text-green-500",
      bgColor: "bg-green-500/10",
    },
    {
      icon: Zap,
      title: "L2 Support",
      description: "Advanced technical expertise and complex issue resolution",
      color: "text-orange-500",
      bgColor: "bg-orange-500/10",
    },
  ]

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Intelligence",
      description: "Advanced language models trained on enterprise knowledge bases",
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "Bank-level encryption and compliance with industry standards",
    },
    {
      icon: Sparkles,
      title: "Context-Aware",
      description: "Understands nuance and maintains conversation context",
    },
    {
      icon: MessageSquare,
      title: "Natural Conversations",
      description: "Human-like interactions that feel authentic and helpful",
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Animated background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/5 via-zinc-950 to-zinc-800/5" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-500/10 via-transparent to-transparent" />

      {/* Hero Section */}
      <section className="relative px-4 pb-20 pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-4 py-1.5 text-sm font-medium text-blue-500 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              Enterprise AI Assistant
            </div>

            {/* Main Heading */}
            <h1 className="text-balance mb-6 text-5xl font-bold tracking-tight text-zinc-100 sm:text-6xl lg:text-7xl">
              Meet Your Team of
              <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                {" "}
                AI Experts
              </span>
            </h1>

            <p className="text-pretty mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-zinc-400 sm:text-xl">
              Instant access to specialized AI assistants for HR, Legal, and Technical Support. Get expert answers in
              seconds, not hours.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <button
                onClick={handleGetStarted}
                className="group flex h-12 items-center gap-2 rounded-lg bg-blue-500 px-8 text-base font-medium text-white shadow-lg transition-colors hover:bg-blue-600"
              >
                Start Chatting
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="flex h-12 items-center gap-2 rounded-lg border border-zinc-800 bg-transparent px-8 text-base font-medium text-zinc-100 transition-colors hover:bg-zinc-900">
                <Shield className="h-4 w-4" />
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 gap-8 sm:grid-cols-4">
              {[
                { value: "99.9%", label: "Uptime" },
                { value: "<2s", label: "Response Time" },
                { value: "24/7", label: "Availability" },
                { value: "4", label: "Personas" },
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl font-bold text-zinc-100">{stat.value}</div>
                  <div className="mt-1 text-sm text-zinc-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Personas Section */}
      <section className="relative px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Choose Your AI Persona
            </h2>
            <p className="text-pretty mx-auto max-w-2xl text-lg text-zinc-400">
              Each persona is trained with specialized knowledge to provide expert assistance in their domain
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {personas.map((persona, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl border border-zinc-800/50 bg-zinc-900/50 p-6 backdrop-blur-sm transition-all hover:scale-105 hover:border-blue-500/50 hover:shadow-xl"
              >
                <div className={`mb-4 inline-flex rounded-xl ${persona.bgColor} p-3`}>
                  <persona.icon className={`h-6 w-6 ${persona.color}`} />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-100">{persona.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-zinc-400">{persona.description}</p>
                <div className="absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r from-blue-500 to-purple-500 transition-all group-hover:w-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <h2 className="text-balance mb-4 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
              Enterprise-Grade Features
            </h2>
            <p className="text-pretty mx-auto max-w-2xl text-lg text-zinc-400">
              Built for businesses that demand reliability, security, and performance
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="mb-4 inline-flex rounded-2xl bg-blue-500/10 p-4">
                  <feature.icon className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="mb-2 text-lg font-semibold text-zinc-100">{feature.title}</h3>
                <p className="text-pretty text-sm leading-relaxed text-zinc-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="relative px-4 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="overflow-hidden rounded-xl border border-zinc-800/50 bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 backdrop-blur-xl">
            <div className="grid gap-8 p-8 lg:grid-cols-2 lg:gap-12 lg:p-12">
              <div>
                <h2 className="text-balance mb-6 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
                  Why Choose Persona AI?
                </h2>
                <div className="space-y-4">
                  {[
                    "Instant access to specialized expertise",
                    "Reduce support ticket volume by 60%",
                    "24/7 availability with no wait times",
                    "Consistent, accurate responses every time",
                    "Seamless integration with existing systems",
                    "Continuous learning and improvement",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-500" />
                      <span className="text-pretty leading-relaxed text-zinc-100">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center">
                <div className="relative">
                  <div className="absolute inset-0 animate-pulse rounded-full bg-blue-500/20 blur-3xl" />
                  <div className="relative rounded-2xl border border-zinc-800/50 bg-zinc-900/50 p-8 backdrop-blur-sm">
                    <Bot className="h-32 w-32 text-blue-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-balance mb-6 text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl">
            Ready to Transform Your Support?
          </h2>
          <p className="text-pretty mx-auto mb-8 max-w-2xl text-lg text-zinc-400">
            Join thousands of companies using AI to deliver exceptional support experiences
          </p>
          <button
            onClick={handleGetStarted}
            className="group mx-auto flex h-14 items-center gap-2 rounded-lg bg-blue-500 px-10 text-lg font-medium text-white shadow-xl transition-colors hover:bg-blue-600"
          >
            Get Started Now
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </section>
    </div>
  )
}
