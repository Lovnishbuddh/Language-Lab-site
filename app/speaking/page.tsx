import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Mic, 
  Target, 
  Clock, 
  Users, 
  Brain, 
  Lightbulb,
  Volume2,
  MessageSquare,
  Presentation,
  CheckCircle
} from "lucide-react"

const tips = [
  {
    icon: Target,
    title: "Know Your Audience",
    description: "Always consider who you're speaking to. Adapt your language, tone, and content to match their level of understanding and interests."
  },
  {
    icon: Clock,
    title: "Practice Pacing",
    description: "Speak at a moderate pace. Too fast and you'll lose your audience; too slow and they'll lose interest. Vary your speed for emphasis."
  },
  {
    icon: Brain,
    title: "Structure Your Thoughts",
    description: "Organize your ideas before speaking. Use the 'Rule of Three' - people remember things better in groups of three."
  },
  {
    icon: Volume2,
    title: "Project Your Voice",
    description: "Speak from your diaphragm, not your throat. A strong, clear voice commands attention and conveys confidence."
  },
  {
    icon: MessageSquare,
    title: "Use Pauses Effectively",
    description: "Strategic pauses give your audience time to absorb information and create dramatic effect. Don't fear silence."
  },
  {
    icon: Lightbulb,
    title: "Tell Stories",
    description: "Stories are memorable and relatable. Use personal anecdotes and examples to illustrate your points and connect emotionally."
  },
]

const videos = [
  {
    title: "How to Speak So That People Want to Listen",
    speaker: "Julian Treasure",
    videoId: "eIho2S0ZahI",
    duration: "10 min"
  },
  {
    title: "The Art of Public Speaking",
    speaker: "TED Talk",
    videoId: "tShavGuo0_E",
    duration: "15 min"
  },
  {
    title: "Body Language & Communication Skills",
    speaker: "Vanessa Van Edwards",
    videoId: "cFLjudWTuGQ",
    duration: "18 min"
  },
]

const techniques = [
  {
    title: "The PREP Method",
    steps: ["Point - State your main point", "Reason - Explain why", "Example - Give an example", "Point - Restate your point"],
    description: "A simple framework for organizing any response"
  },
  {
    title: "Mirror Technique",
    steps: ["Observe the listener's body language", "Subtly match their posture", "Match their speaking pace", "Build rapport naturally"],
    description: "Build connection through subtle mimicry"
  },
  {
    title: "Power Pose",
    steps: ["Stand with feet shoulder-width apart", "Hands on hips or arms wide", "Hold for 2 minutes before speaking", "Boost confidence hormones"],
    description: "Boost your confidence before presentations"
  },
]

export default function SpeakingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-chart-1/10 via-transparent to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-1/10 text-chart-1 text-sm font-medium">
                <Mic className="h-4 w-4" />
                Speaking Skills
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                Master the Art of <span className="text-chart-1">Effective Speaking</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Learn techniques to speak with confidence, clarity, and impact. Whether it&apos;s public speaking, presentations, or everyday conversations.
              </p>
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Essential Speaking Tips</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Master these fundamental principles to become a more effective and confident speaker.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tips.map((tip) => {
                const Icon = tip.icon
                return (
                  <Card key={tip.title} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-chart-1/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-chart-1" />
                      </div>
                      <CardTitle className="text-lg">{tip.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {tip.description}
                      </p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-16 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Video Tutorials</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Watch expert speakers share their insights and techniques for effective communication.
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {videos.map((video) => (
                <Card key={video.videoId} className="overflow-hidden">
                  <div className="aspect-video relative">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.videoId}`}
                      title={video.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary">{video.duration}</Badge>
                    </div>
                    <CardTitle className="text-lg">{video.title}</CardTitle>
                    <CardDescription>{video.speaker}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Techniques Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Proven Techniques</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Use these structured approaches to improve your speaking in any situation.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {techniques.map((technique) => (
                <Card key={technique.title} className="border-2 border-primary/20">
                  <CardHeader>
                    <div className="flex items-center gap-2 mb-2">
                      <Presentation className="h-5 w-5 text-primary" />
                      <Badge className="bg-primary text-primary-foreground">Technique</Badge>
                    </div>
                    <CardTitle>{technique.title}</CardTitle>
                    <CardDescription>{technique.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {technique.steps.map((step, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                            {index + 1}
                          </span>
                          <span className="text-sm text-muted-foreground">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Practice Section */}
        <section className="py-16 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold text-foreground text-balance">Practice Makes Perfect</h2>
              <p className="text-muted-foreground text-lg">
                The best way to improve your speaking skills is through consistent practice. Here are some exercises to try:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left mt-8">
                {[
                  "Record yourself speaking and listen back",
                  "Practice in front of a mirror",
                  "Join a local Toastmasters club",
                  "Give impromptu speeches on random topics",
                  "Read aloud for 10 minutes daily",
                  "Speak to yourself while doing tasks"
                ].map((exercise) => (
                  <div key={exercise} className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border">
                    <CheckCircle className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-foreground">{exercise}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
