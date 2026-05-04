"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { 
  Ear, 
  Brain, 
  Heart, 
  Focus, 
  MessageCircle,
  Repeat,
  CheckCircle,
  XCircle,
  Play,
  RotateCcw
} from "lucide-react"

const skills = [
  {
    icon: Focus,
    title: "Focused Attention",
    description: "Give your full attention to the speaker. Put away distractions like your phone and maintain eye contact."
  },
  {
    icon: Brain,
    title: "Active Processing",
    description: "Don't just hear words—think about what they mean. Relate new information to what you already know."
  },
  {
    icon: Heart,
    title: "Empathetic Listening",
    description: "Try to understand the speaker's emotions and perspective, not just their words."
  },
  {
    icon: MessageCircle,
    title: "Asking Questions",
    description: "Clarify understanding by asking relevant questions. This shows engagement and ensures comprehension."
  },
  {
    icon: Repeat,
    title: "Paraphrasing",
    description: "Restate what you've heard in your own words to confirm understanding and show you're listening."
  },
]

const videos = [
  {
    title: "Active Listening Skills",
    speaker: "Mind Tools",
    videoId: "rzsVh8YwZEQ",
    duration: "6 min"
  },
  {
    title: "5 Ways to Listen Better",
    speaker: "Julian Treasure",
    videoId: "cSohjlYQI2A",
    duration: "8 min"
  },
]

interface Exercise {
  id: number
  type: "audio" | "comprehension"
  title: string
  description: string
  passage?: string
  questions: {
    question: string
    options: string[]
    correct: number
  }[]
}

const exercises: Exercise[] = [
  {
    id: 1,
    type: "comprehension",
    title: "Meeting Summary",
    description: "Read the following passage carefully, then answer the questions to test your comprehension.",
    passage: "Sarah had a productive meeting with her team this morning. They discussed the quarterly sales report, which showed a 15% increase compared to last quarter. The team decided to focus on three main goals: improving customer service response times, launching the new product line by September, and expanding into two new markets. John was assigned to lead the customer service initiative, while Maria would handle the product launch. The next meeting was scheduled for Friday at 2 PM.",
    questions: [
      {
        question: "What percentage did sales increase?",
        options: ["10%", "15%", "20%", "25%"],
        correct: 1
      },
      {
        question: "When is the new product line expected to launch?",
        options: ["August", "September", "October", "November"],
        correct: 1
      },
      {
        question: "Who is leading the customer service initiative?",
        options: ["Sarah", "Maria", "John", "The whole team"],
        correct: 2
      },
      {
        question: "When is the next meeting scheduled?",
        options: ["Monday at 10 AM", "Wednesday at 3 PM", "Friday at 2 PM", "Friday at 10 AM"],
        correct: 2
      }
    ]
  },
  {
    id: 2,
    type: "comprehension",
    title: "News Report",
    description: "Read this news excerpt and answer the comprehension questions.",
    passage: "A new study from the University of Cambridge has found that regular exercise can significantly improve memory and cognitive function in adults over 50. The research, which followed 3,000 participants over five years, showed that those who exercised for at least 30 minutes, three times a week, performed 25% better on memory tests compared to sedentary individuals. Dr. Emma Williams, the lead researcher, recommends a combination of aerobic exercise and strength training for optimal brain health. The findings were published in the Journal of Neuroscience.",
    questions: [
      {
        question: "How many participants were in the study?",
        options: ["1,000", "2,000", "3,000", "5,000"],
        correct: 2
      },
      {
        question: "How long did the study last?",
        options: ["Three years", "Four years", "Five years", "Six years"],
        correct: 2
      },
      {
        question: "What percentage improvement was seen in memory tests?",
        options: ["15%", "20%", "25%", "30%"],
        correct: 2
      },
      {
        question: "Who was the lead researcher?",
        options: ["Dr. John Smith", "Dr. Emma Williams", "Dr. Sarah Brown", "Dr. Michael Davis"],
        correct: 1
      }
    ]
  },
]

function ExerciseCard({ exercise }: { exercise: Exercise }) {
  const [started, setStarted] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(exercise.questions.length).fill(null))
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers]
    newAnswers[currentQuestion] = optionIndex
    setAnswers(newAnswers)
  }

  const nextQuestion = () => {
    if (currentQuestion < exercise.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const reset = () => {
    setStarted(false)
    setCurrentQuestion(0)
    setAnswers(new Array(exercise.questions.length).fill(null))
    setShowResults(false)
  }

  const score = answers.filter((answer, index) => answer === exercise.questions[index].correct).length

  if (!started) {
    return (
      <Card className="border-2 border-chart-2/20">
        <CardHeader>
          <Badge className="w-fit bg-chart-2 text-white">Exercise</Badge>
          <CardTitle>{exercise.title}</CardTitle>
          <CardDescription>{exercise.description}</CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={() => setStarted(true)} className="w-full">
            <Play className="mr-2 h-4 w-4" /> Start Exercise
          </Button>
        </CardContent>
      </Card>
    )
  }

  if (showResults) {
    return (
      <Card className="border-2 border-chart-2/20">
        <CardHeader>
          <CardTitle>Results: {exercise.title}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-6">
            <div className="text-5xl font-bold text-primary mb-2">{score}/{exercise.questions.length}</div>
            <p className="text-muted-foreground">
              {score === exercise.questions.length ? "Perfect score! Excellent listening skills!" :
               score >= exercise.questions.length / 2 ? "Good job! Keep practicing!" :
               "Keep practicing! Review the passage and try again."}
            </p>
          </div>
          <div className="space-y-3">
            {exercise.questions.map((q, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                {answers[index] === q.correct ? (
                  <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive shrink-0" />
                )}
                <div className="text-sm">
                  <p className="font-medium">{q.question}</p>
                  <p className="text-muted-foreground">Correct: {q.options[q.correct]}</p>
                </div>
              </div>
            ))}
          </div>
          <Button onClick={reset} variant="outline" className="w-full">
            <RotateCcw className="mr-2 h-4 w-4" /> Try Again
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-2 border-chart-2/20">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge className="bg-chart-2 text-white">Question {currentQuestion + 1}/{exercise.questions.length}</Badge>
        </div>
        <CardTitle className="text-lg">{exercise.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {exercise.passage && (
          <div className="p-4 bg-muted/50 rounded-lg border border-border">
            <p className="text-sm leading-relaxed text-foreground">{exercise.passage}</p>
          </div>
        )}
        <div className="space-y-4">
          <p className="font-medium text-foreground">{exercise.questions[currentQuestion].question}</p>
          <div className="space-y-2">
            {exercise.questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                className={`w-full text-left p-3 rounded-lg border transition-all ${
                  answers[currentQuestion] === index
                    ? "border-primary bg-primary/10 text-foreground"
                    : "border-border hover:border-primary/50 hover:bg-muted/50 text-foreground"
                }`}
              >
                <span className="font-medium mr-2">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>
        <Button 
          onClick={nextQuestion} 
          disabled={answers[currentQuestion] === null}
          className="w-full"
        >
          {currentQuestion < exercise.questions.length - 1 ? "Next Question" : "See Results"}
        </Button>
      </CardContent>
    </Card>
  )
}

export default function ListeningPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-chart-2/10 via-transparent to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-2/10 text-chart-2 text-sm font-medium">
                <Ear className="h-4 w-4" />
                Listening Skills
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                Become an <span className="text-chart-2">Active Listener</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Effective listening is more than just hearing words. Learn techniques to truly understand, remember, and respond to what others are saying.
              </p>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Key Listening Skills</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Develop these essential skills to become a better listener and communicator.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill) => {
                const Icon = skill.icon
                return (
                  <Card key={skill.title} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-chart-2/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-chart-2" />
                      </div>
                      <CardTitle className="text-lg">{skill.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {skill.description}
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
                Watch expert explanations on improving your listening abilities.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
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

        {/* Exercises Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">Practice Exercises</h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Test your comprehension with these interactive exercises. Read carefully and answer the questions.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {exercises.map((exercise) => (
                <ExerciseCard key={exercise.id} exercise={exercise} />
              ))}
            </div>
          </div>
        </section>

        {/* Tips Section */}
        <section className="py-16 bg-chart-2/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Daily Listening Tips</h2>
              <div className="space-y-4">
                {[
                  "Put away your phone during conversations",
                  "Make eye contact and nod to show you're engaged",
                  "Don't interrupt—wait for pauses to respond",
                  "Summarize what you heard before responding",
                  "Ask clarifying questions when unsure",
                  "Listen for emotions, not just words",
                  "Practice with podcasts and audiobooks",
                  "Take notes during meetings and lectures"
                ].map((tip, index) => (
                  <div key={index} className="flex items-start gap-4 bg-card p-4 rounded-lg border border-border">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chart-2/10 text-chart-2 font-bold text-sm">
                      {index + 1}
                    </span>
                    <span className="text-foreground pt-1">{tip}</span>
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
