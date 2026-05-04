"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useState } from "react"
import { 
  PenTool, 
  Mail, 
  FileText, 
  CheckCircle,
  Copy,
  Check,
  Briefcase,
  GraduationCap,
  Heart,
  AlertCircle
} from "lucide-react"

const emailTemplates = [
  {
    id: "formal",
    title: "Formal Business Email",
    icon: Briefcase,
    description: "For professional correspondence with clients, executives, or external stakeholders.",
    template: `Subject: [Clear and Specific Subject Line]

Dear [Mr./Ms./Dr. Last Name],

I hope this email finds you well. I am writing to [state the purpose of your email clearly].

[Body paragraph 1: Provide context or background information]

[Body paragraph 2: Main content, details, or request]

[Body paragraph 3: Any additional information or next steps]

Please let me know if you have any questions or require further clarification. I look forward to hearing from you.

Best regards,
[Your Full Name]
[Your Title]
[Your Contact Information]`,
    tips: [
      "Always use a professional greeting",
      "Keep paragraphs short and focused",
      "Proofread before sending",
      "Include a clear call to action"
    ]
  },
  {
    id: "followup",
    title: "Follow-up Email",
    icon: Mail,
    description: "For following up after meetings, interviews, or previous correspondence.",
    template: `Subject: Follow-up: [Original Subject/Meeting Topic]

Dear [Name],

Thank you for taking the time to [meet with me/discuss/speak with me] on [date]. I enjoyed learning more about [topic discussed].

As discussed, I wanted to [recap key points/provide requested information/confirm next steps]:

• [Key point or action item 1]
• [Key point or action item 2]
• [Key point or action item 3]

Please don't hesitate to reach out if you need any additional information. I look forward to [next step].

Best regards,
[Your Name]`,
    tips: [
      "Send within 24-48 hours",
      "Reference specific conversation points",
      "Be concise and action-oriented",
      "Express genuine appreciation"
    ]
  },
  {
    id: "request",
    title: "Request Email",
    icon: AlertCircle,
    description: "For making requests, asking for information, or seeking assistance.",
    template: `Subject: Request for [Specific Item/Information/Assistance]

Dear [Name],

I hope you're doing well. I am reaching out to request [specific request].

[Explain why you need this and provide any relevant context]

Specifically, I would appreciate if you could:
1. [Specific item or action needed]
2. [Additional requirement if applicable]

If possible, I would need this by [deadline]. However, I understand if you need more time, and I'm flexible with the timeline.

Thank you in advance for your assistance. Please let me know if you have any questions.

Kind regards,
[Your Name]`,
    tips: [
      "Be specific about what you need",
      "Provide context for your request",
      "Include a realistic deadline",
      "Show appreciation in advance"
    ]
  },
]

const resumeTips = [
  {
    category: "Format & Structure",
    tips: [
      "Keep your resume to 1-2 pages maximum",
      "Use a clean, professional font (Arial, Calibri, or Garamond)",
      "Maintain consistent formatting throughout",
      "Use bullet points for easy readability",
      "Include clear section headers"
    ]
  },
  {
    category: "Content",
    tips: [
      "Start with a strong professional summary",
      "Use action verbs to describe achievements",
      "Quantify accomplishments with numbers when possible",
      "Tailor your resume to each job application",
      "Focus on relevant experience and skills"
    ]
  },
  {
    category: "Keywords & ATS",
    tips: [
      "Include keywords from the job description",
      "Avoid tables, graphics, or unusual formatting",
      "Use standard section headings",
      "Save as PDF unless otherwise specified",
      "Test your resume with ATS checker tools"
    ]
  },
  {
    category: "Common Mistakes to Avoid",
    tips: [
      "Spelling and grammatical errors",
      "Including irrelevant personal information",
      "Using generic or vague descriptions",
      "Listing duties instead of achievements",
      "Outdated or unprofessional email addresses"
    ]
  }
]

const writingTips = [
  {
    title: "Know Your Audience",
    description: "Adapt your tone, vocabulary, and level of detail based on who will read your writing."
  },
  {
    title: "Start Strong",
    description: "Hook readers with a compelling opening. State your main point or purpose early."
  },
  {
    title: "Be Concise",
    description: "Remove unnecessary words. Every sentence should serve a purpose."
  },
  {
    title: "Use Active Voice",
    description: "Active voice makes writing clearer and more engaging than passive constructions."
  },
  {
    title: "Edit Ruthlessly",
    description: "Good writing is rewriting. Review, revise, and refine your work multiple times."
  },
  {
    title: "Read Aloud",
    description: "Hearing your words helps catch awkward phrasing and rhythm issues."
  },
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Button variant="outline" size="sm" onClick={handleCopy}>
      {copied ? (
        <>
          <Check className="mr-2 h-4 w-4" /> Copied!
        </>
      ) : (
        <>
          <Copy className="mr-2 h-4 w-4" /> Copy Template
        </>
      )}
    </Button>
  )
}

export default function WritingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-chart-3/10 via-transparent to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-3/10 text-chart-3 text-sm font-medium">
                <PenTool className="h-4 w-4" />
                Writing Skills
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                Write with <span className="text-chart-3">Clarity & Impact</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From professional emails to compelling resumes, learn the techniques that make your writing stand out and achieve results.
              </p>
            </div>
          </div>
        </section>

        {/* Writing Tips */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Essential Writing Principles</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Master these fundamental principles to improve all your written communication.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {writingTips.map((tip, index) => (
                <Card key={tip.title} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/10 mb-4">
                      <span className="font-bold text-chart-3">{index + 1}</span>
                    </div>
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {tip.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Email Templates */}
        <section className="py-16 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Email Templates</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Use these professional email templates for various business situations. Customize them to fit your needs.
              </p>
            </div>
            <Tabs defaultValue="formal" className="max-w-4xl mx-auto">
              <TabsList className="grid w-full grid-cols-3">
                {emailTemplates.map((template) => (
                  <TabsTrigger key={template.id} value={template.id} className="text-xs sm:text-sm">
                    {template.title.split(" ")[0]}
                  </TabsTrigger>
                ))}
              </TabsList>
              {emailTemplates.map((template) => {
                const Icon = template.icon
                return (
                  <TabsContent key={template.id} value={template.id}>
                    <Card>
                      <CardHeader>
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-chart-3/10">
                            <Icon className="h-5 w-5 text-chart-3" />
                          </div>
                          <div>
                            <CardTitle>{template.title}</CardTitle>
                            <CardDescription>{template.description}</CardDescription>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="relative">
                          <pre className="bg-muted/50 p-4 rounded-lg text-sm overflow-x-auto whitespace-pre-wrap font-mono border border-border text-foreground">
                            {template.template}
                          </pre>
                          <div className="absolute top-2 right-2">
                            <CopyButton text={template.template} />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold mb-3 text-foreground">Tips for this template:</h4>
                          <ul className="space-y-2">
                            {template.tips.map((tip) => (
                              <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <CheckCircle className="h-4 w-4 text-chart-3 mt-0.5 shrink-0" />
                                {tip}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                )
              })}
            </Tabs>
          </div>
        </section>

        {/* Resume Tips */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                <FileText className="h-4 w-4" />
                Resume Writing
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Resume Writing Tips</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Your resume is often your first impression. Make it count with these professional tips.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {resumeTips.map((section) => (
                <Card key={section.category} className="border-2 border-primary/10">
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                      {section.category === "Common Mistakes to Avoid" ? (
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      ) : section.category === "Format & Structure" ? (
                        <FileText className="h-5 w-5 text-primary" />
                      ) : section.category === "Keywords & ATS" ? (
                        <GraduationCap className="h-5 w-5 text-chart-2" />
                      ) : (
                        <Heart className="h-5 w-5 text-chart-3" />
                      )}
                      {section.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.tips.map((tip) => (
                        <li key={tip} className="flex items-start gap-3 text-sm">
                          <CheckCircle className={`h-4 w-4 mt-0.5 shrink-0 ${
                            section.category === "Common Mistakes to Avoid" 
                              ? "text-destructive" 
                              : "text-primary"
                          }`} />
                          <span className="text-muted-foreground">{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Video Section */}
        <section className="py-16 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Video Tutorials</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Learn professional writing techniques from expert instructors.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="overflow-hidden">
                <div className="aspect-video relative">
                  <iframe
                    src="https://www.youtube.com/embed/vtIzMaLkCaM"
                    title="How to Write Professional Emails"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary">8 min</Badge>
                  <CardTitle className="text-lg">Professional Email Writing</CardTitle>
                  <CardDescription>Essential tips for business communication</CardDescription>
                </CardHeader>
              </Card>
              <Card className="overflow-hidden">
                <div className="aspect-video relative">
                  <iframe
                    src="https://www.youtube.com/embed/Tt08KmFfIYQ"
                    title="Resume Writing Tips"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <CardHeader>
                  <Badge variant="secondary">12 min</Badge>
                  <CardTitle className="text-lg">Resume Writing Masterclass</CardTitle>
                  <CardDescription>Create a resume that gets interviews</CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
