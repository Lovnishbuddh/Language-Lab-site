import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { 
  MessageCircle, 
  Mic, 
  Ear, 
  PenTool, 
  BookOpen, 
  Languages, 
  HelpCircle, 
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  TrendingUp
} from "lucide-react"

const skills = [
  {
    icon: Mic,
    title: "Speaking Skills",
    description: "Master public speaking, presentations, and everyday conversations with confidence.",
    href: "/speaking",
    color: "bg-chart-1/10 text-chart-1"
  },
  {
    icon: Ear,
    title: "Listening Skills",
    description: "Develop active listening techniques to understand and retain information better.",
    href: "/listening",
    color: "bg-chart-2/10 text-chart-2"
  },
  {
    icon: PenTool,
    title: "Writing Skills",
    description: "Learn professional email formats, resume writing, and business communication.",
    href: "/writing",
    color: "bg-chart-3/10 text-chart-3"
  },
  {
    icon: BookOpen,
    title: "Vocabulary",
    description: "Expand your word power with curated vocabulary lists and daily practice.",
    href: "/vocabulary",
    color: "bg-chart-4/10 text-chart-4"
  },
  {
    icon: Languages,
    title: "Translation",
    description: "Translate text between multiple languages instantly with our powerful tool.",
    href: "/translation",
    color: "bg-chart-5/10 text-chart-5"
  },
  {
    icon: HelpCircle,
    title: "Quiz",
    description: "Test your knowledge with interactive quizzes and track your progress.",
    href: "/quiz",
    color: "bg-primary/10 text-primary"
  },
]

const benefits = [
  "Expert-curated content and tips",
  "Interactive exercises and quizzes",
  "Video tutorials from professionals",
  "Multi-language translation support",
  "Track your learning progress",
  "Mobile-friendly experience"
]

const stats = [
  { icon: Users, value: "50K+", label: "Active Learners" },
  { icon: Award, value: "200+", label: "Video Lessons" },
  { icon: TrendingUp, value: "95%", label: "Success Rate" },
]

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5" />
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <MessageCircle className="h-4 w-4" />
                Start Your Communication Journey
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
                Improve Your{" "}
                <span className="text-primary">Communication Skills</span>{" "}
                & Vocabulary
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-pretty">
                Master the art of effective communication with our comprehensive platform. 
                From speaking and listening to writing and vocabulary building — we&apos;ve got you covered.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" asChild>
                  <Link href="/speaking">
                    Get Started <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/quiz">Take a Quiz</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-12 border-y border-border bg-card">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {stats.map((stat) => {
                const Icon = stat.icon
                return (
                  <div key={stat.label} className="flex flex-col items-center text-center gap-2">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <span className="text-3xl font-bold text-foreground">{stat.value}</span>
                    <span className="text-sm text-muted-foreground">{stat.label}</span>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Skills Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
                Explore Our Learning Modules
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose from a variety of modules designed to enhance every aspect of your communication abilities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill) => {
                const Icon = skill.icon
                return (
                  <Link key={skill.href} href={skill.href}>
                    <Card className="h-full transition-all duration-300 hover:shadow-lg hover:border-primary/50 hover:-translate-y-1">
                      <CardHeader>
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${skill.color}`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle className="text-xl">{skill.title}</CardTitle>
                        <CardDescription className="leading-relaxed">
                          {skill.description}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <span className="inline-flex items-center text-sm font-medium text-primary">
                          Start Learning <ArrowRight className="ml-1 h-4 w-4" />
                        </span>
                      </CardContent>
                    </Card>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-20 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                  Why Choose CommSkill Pro?
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Our platform combines expert knowledge with interactive learning to help you become a better communicator in every situation.
                </p>
                <ul className="space-y-4">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3">
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10">
                        <CheckCircle className="h-4 w-4 text-primary" />
                      </div>
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative">
                <div className="aspect-video rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
                  <div className="text-center space-y-4 p-8">
                    <div className="flex justify-center gap-4">
                      <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                        <Mic className="h-8 w-8 text-primary" />
                      </div>
                      <div className="h-16 w-16 rounded-full bg-accent/20 flex items-center justify-center">
                        <PenTool className="h-8 w-8 text-accent" />
                      </div>
                      <div className="h-16 w-16 rounded-full bg-chart-2/20 flex items-center justify-center">
                        <BookOpen className="h-8 w-8 text-chart-2" />
                      </div>
                    </div>
                    <p className="text-lg font-medium text-foreground">
                      All-in-One Communication Platform
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Ready to Transform Your Communication?
              </h2>
              <p className="text-muted-foreground text-lg">
                Start with any module and begin your journey to becoming a more effective communicator today.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/speaking">
                    Explore Speaking <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/translation">Try Translation Tool</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
