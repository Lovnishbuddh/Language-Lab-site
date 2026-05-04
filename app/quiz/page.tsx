"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { useState } from "react"
import { 
  HelpCircle, 
  CheckCircle,
  XCircle,
  RotateCcw,
  Trophy,
  Clock,
  Target,
  ArrowRight,
  Mic,
  Ear,
  PenTool,
  BookOpen
} from "lucide-react"

interface Question {
  id: number
  question: string
  options: string[]
  correct: number
  explanation: string
  category: "speaking" | "listening" | "writing" | "vocabulary"
}

const allQuestions: Question[] = [
  // Speaking Questions
  {
    id: 1,
    question: "What is the 'Rule of Three' in public speaking?",
    options: [
      "Speaking for exactly three minutes",
      "People remember information better when presented in groups of three",
      "Using three different tones of voice",
      "Making eye contact with three audience members"
    ],
    correct: 1,
    explanation: "The Rule of Three states that information is more memorable and impactful when presented in groups of three. This is why many famous speeches, stories, and presentations use triads.",
    category: "speaking"
  },
  {
    id: 2,
    question: "What does 'power posing' help with before a presentation?",
    options: [
      "Improving vocabulary",
      "Memorizing content",
      "Boosting confidence",
      "Reducing speaking time"
    ],
    correct: 2,
    explanation: "Power posing (standing in confident, expansive postures) has been shown to increase confidence hormones and reduce stress before important speaking events.",
    category: "speaking"
  },
  {
    id: 3,
    question: "Why are strategic pauses important in speaking?",
    options: [
      "To catch your breath only",
      "To give the audience time to absorb information and create emphasis",
      "To make the speech longer",
      "To check your notes"
    ],
    correct: 1,
    explanation: "Strategic pauses give your audience time to process information, create dramatic effect, and emphasize important points. They also help you appear more confident and in control.",
    category: "speaking"
  },
  // Listening Questions
  {
    id: 4,
    question: "What is 'active listening'?",
    options: [
      "Listening while doing other activities",
      "Fully concentrating, understanding, responding, and remembering what's being said",
      "Listening only to the main points",
      "Listening while taking notes"
    ],
    correct: 1,
    explanation: "Active listening involves fully focusing on the speaker, understanding their message, responding thoughtfully, and remembering the conversation. It goes beyond simply hearing words.",
    category: "listening"
  },
  {
    id: 5,
    question: "Why is paraphrasing important in communication?",
    options: [
      "To show off your vocabulary",
      "To make conversations longer",
      "To confirm understanding and show you're engaged",
      "To correct the speaker"
    ],
    correct: 2,
    explanation: "Paraphrasing—restating what you heard in your own words—confirms your understanding, shows the speaker you're engaged, and prevents miscommunication.",
    category: "listening"
  },
  {
    id: 6,
    question: "What should you avoid while listening to someone?",
    options: [
      "Making eye contact",
      "Nodding occasionally",
      "Interrupting before they finish",
      "Asking clarifying questions"
    ],
    correct: 2,
    explanation: "Interrupting before someone finishes speaking is a major barrier to effective listening. It can make the speaker feel unvalued and causes you to miss important information.",
    category: "listening"
  },
  // Writing Questions
  {
    id: 7,
    question: "What does 'concise writing' mean?",
    options: [
      "Writing very long sentences",
      "Using complex vocabulary",
      "Expressing ideas in few words without losing meaning",
      "Writing in a formal tone only"
    ],
    correct: 2,
    explanation: "Concise writing means expressing ideas clearly and efficiently, using only necessary words. It makes your writing easier to read and more impactful.",
    category: "writing"
  },
  {
    id: 8,
    question: "What is the best practice for email subject lines?",
    options: [
      "Keep them vague for curiosity",
      "Make them clear and specific",
      "Use all capital letters",
      "Include multiple topics"
    ],
    correct: 1,
    explanation: "Email subject lines should be clear and specific so recipients immediately understand the email's purpose. This increases open rates and helps with organization.",
    category: "writing"
  },
  {
    id: 9,
    question: "Why is active voice preferred over passive voice in most writing?",
    options: [
      "It sounds more formal",
      "It uses more words",
      "It's clearer and more direct",
      "It's easier to write"
    ],
    correct: 2,
    explanation: "Active voice ('The team completed the project') is clearer and more direct than passive voice ('The project was completed by the team'). It makes your writing more engaging and easier to understand.",
    category: "writing"
  },
  // Vocabulary Questions
  {
    id: 10,
    question: "What does 'eloquent' mean?",
    options: [
      "Speaking very quickly",
      "Fluent and persuasive in speaking or writing",
      "Using difficult words",
      "Speaking in multiple languages"
    ],
    correct: 1,
    explanation: "'Eloquent' describes someone who speaks or writes in a fluent, persuasive, and expressive manner. An eloquent speaker can move and inspire their audience.",
    category: "vocabulary"
  },
  {
    id: 11,
    question: "What is a synonym for 'pragmatic'?",
    options: [
      "Theoretical",
      "Impractical",
      "Realistic",
      "Idealistic"
    ],
    correct: 2,
    explanation: "'Pragmatic' means dealing with things in a practical, realistic way. 'Realistic' is a close synonym, while 'theoretical', 'impractical', and 'idealistic' are more like antonyms.",
    category: "vocabulary"
  },
  {
    id: 12,
    question: "What does 'meticulous' describe?",
    options: [
      "Being careless",
      "Being very careful and precise",
      "Being quick",
      "Being disorganized"
    ],
    correct: 1,
    explanation: "'Meticulous' means showing great attention to detail and being very careful and precise. A meticulous person pays close attention to even small details.",
    category: "vocabulary"
  },
]

const categories = [
  { id: "all", name: "All Topics", icon: HelpCircle, count: allQuestions.length },
  { id: "speaking", name: "Speaking", icon: Mic, count: allQuestions.filter(q => q.category === "speaking").length },
  { id: "listening", name: "Listening", icon: Ear, count: allQuestions.filter(q => q.category === "listening").length },
  { id: "writing", name: "Writing", icon: PenTool, count: allQuestions.filter(q => q.category === "writing").length },
  { id: "vocabulary", name: "Vocabulary", icon: BookOpen, count: allQuestions.filter(q => q.category === "vocabulary").length },
]

type QuizState = "select" | "quiz" | "results"

export default function QuizPage() {
  const [quizState, setQuizState] = useState<QuizState>("select")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showExplanation, setShowExplanation] = useState(false)
  const [score, setScore] = useState(0)
  const [answers, setAnswers] = useState<(number | null)[]>([])

  const startQuiz = (category: string) => {
    const filteredQuestions = category === "all" 
      ? allQuestions 
      : allQuestions.filter(q => q.category === category)
    
    // Shuffle questions
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5)
    setQuestions(shuffled.slice(0, Math.min(10, shuffled.length)))
    setSelectedCategory(category)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setAnswers([])
    setQuizState("quiz")
  }

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return
    
    setSelectedAnswer(index)
    setShowExplanation(true)
    
    const newAnswers = [...answers, index]
    setAnswers(newAnswers)
    
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setShowExplanation(false)
    } else {
      setQuizState("results")
    }
  }

  const restartQuiz = () => {
    setQuizState("select")
    setQuestions([])
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowExplanation(false)
    setScore(0)
    setAnswers([])
  }

  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-primary/10 via-transparent to-accent/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium">
                <HelpCircle className="h-4 w-4" />
                Knowledge Quiz
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                Test Your <span className="text-primary">Communication Skills</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Challenge yourself with our interactive quizzes covering speaking, listening, writing, and vocabulary. Track your progress and learn from detailed explanations.
              </p>
            </div>
          </div>
        </section>

        {/* Quiz Content */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              
              {/* Category Selection */}
              {quizState === "select" && (
                <div className="space-y-8">
                  <div className="text-center">
                    <h2 className="text-2xl font-bold text-foreground mb-2">Choose a Topic</h2>
                    <p className="text-muted-foreground">Select a category to start your quiz</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {categories.map((category) => {
                      const Icon = category.icon
                      return (
                        <Card 
                          key={category.id}
                          className="cursor-pointer hover:border-primary hover:shadow-lg transition-all"
                          onClick={() => startQuiz(category.id)}
                        >
                          <CardContent className="p-6 flex items-center gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                              <Icon className="h-6 w-6 text-primary" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-foreground">{category.name}</h3>
                              <p className="text-sm text-muted-foreground">{category.count} questions</p>
                            </div>
                            <ArrowRight className="h-5 w-5 text-muted-foreground" />
                          </CardContent>
                        </Card>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* Quiz Questions */}
              {quizState === "quiz" && questions.length > 0 && (
                <div className="space-y-6">
                  {/* Progress */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Question {currentQuestion + 1} of {questions.length}
                      </span>
                      <Badge variant="secondary">
                        <Target className="h-3 w-3 mr-1" />
                        Score: {score}/{currentQuestion + (selectedAnswer !== null ? 1 : 0)}
                      </Badge>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>

                  {/* Question Card */}
                  <Card className="border-2">
                    <CardHeader>
                      <Badge className="w-fit mb-2 capitalize">{questions[currentQuestion].category}</Badge>
                      <CardTitle className="text-xl leading-relaxed">
                        {questions[currentQuestion].question}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Options */}
                      <div className="space-y-3">
                        {questions[currentQuestion].options.map((option, index) => {
                          const isSelected = selectedAnswer === index
                          const isCorrect = index === questions[currentQuestion].correct
                          const showResult = selectedAnswer !== null
                          
                          let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all "
                          
                          if (showResult) {
                            if (isCorrect) {
                              buttonClass += "border-green-500 bg-green-500/10 text-foreground"
                            } else if (isSelected && !isCorrect) {
                              buttonClass += "border-destructive bg-destructive/10 text-foreground"
                            } else {
                              buttonClass += "border-border text-muted-foreground"
                            }
                          } else {
                            buttonClass += "border-border hover:border-primary hover:bg-primary/5 text-foreground"
                          }

                          return (
                            <button
                              key={index}
                              onClick={() => handleAnswer(index)}
                              disabled={selectedAnswer !== null}
                              className={buttonClass}
                            >
                              <div className="flex items-center gap-3">
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-current font-medium text-sm">
                                  {String.fromCharCode(65 + index)}
                                </span>
                                <span className="flex-1">{option}</span>
                                {showResult && isCorrect && (
                                  <CheckCircle className="h-5 w-5 text-green-500" />
                                )}
                                {showResult && isSelected && !isCorrect && (
                                  <XCircle className="h-5 w-5 text-destructive" />
                                )}
                              </div>
                            </button>
                          )
                        })}
                      </div>

                      {/* Explanation */}
                      {showExplanation && (
                        <div className="p-4 bg-muted/50 rounded-lg border border-border mt-4">
                          <h4 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                            {selectedAnswer === questions[currentQuestion].correct ? (
                              <>
                                <CheckCircle className="h-5 w-5 text-green-500" />
                                Correct!
                              </>
                            ) : (
                              <>
                                <XCircle className="h-5 w-5 text-destructive" />
                                Incorrect
                              </>
                            )}
                          </h4>
                          <p className="text-muted-foreground text-sm">
                            {questions[currentQuestion].explanation}
                          </p>
                        </div>
                      )}

                      {/* Next Button */}
                      {selectedAnswer !== null && (
                        <Button onClick={nextQuestion} className="w-full mt-4">
                          {currentQuestion < questions.length - 1 ? "Next Question" : "See Results"}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Results */}
              {quizState === "results" && (
                <Card className="text-center border-2">
                  <CardHeader>
                    <div className="flex justify-center mb-4">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                        <Trophy className={`h-10 w-10 ${score >= questions.length * 0.7 ? 'text-accent' : 'text-primary'}`} />
                      </div>
                    </div>
                    <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
                    <CardDescription className="text-lg">
                      {categories.find(c => c.id === selectedCategory)?.name} Quiz
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="py-6">
                      <div className="text-6xl font-bold text-primary mb-2">
                        {score}/{questions.length}
                      </div>
                      <p className="text-muted-foreground">
                        {Math.round((score / questions.length) * 100)}% Correct
                      </p>
                    </div>

                    <div className="p-4 bg-muted/50 rounded-lg">
                      <p className="text-foreground">
                        {score === questions.length 
                          ? "Perfect score! You're a communication expert!" 
                          : score >= questions.length * 0.7 
                            ? "Great job! You have strong communication knowledge." 
                            : score >= questions.length * 0.5 
                              ? "Good effort! Keep learning to improve your skills." 
                              : "Keep practicing! Review the topics and try again."}
                      </p>
                    </div>

                    {/* Question Review */}
                    <div className="text-left space-y-3">
                      <h3 className="font-semibold text-foreground">Question Review</h3>
                      {questions.map((q, index) => (
                        <div 
                          key={q.id} 
                          className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border"
                        >
                          {answers[index] === q.correct ? (
                            <CheckCircle className="h-5 w-5 text-green-500 shrink-0" />
                          ) : (
                            <XCircle className="h-5 w-5 text-destructive shrink-0" />
                          )}
                          <span className="text-sm text-foreground truncate flex-1">{q.question}</span>
                          <Badge variant="outline" className="capitalize shrink-0">{q.category}</Badge>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                      <Button onClick={() => startQuiz(selectedCategory)} className="flex-1">
                        <RotateCcw className="mr-2 h-4 w-4" /> Retry Quiz
                      </Button>
                      <Button onClick={restartQuiz} variant="outline" className="flex-1">
                        Choose Another Topic
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </section>

        {/* Video Section */}
        {quizState === "select" && (
          <section className="py-16 bg-card border-y border-border">
            <div className="container mx-auto px-4">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Learn Before You Quiz</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Watch these helpful videos to improve your communication skills before taking the quiz.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                <Card className="overflow-hidden">
                  <div className="aspect-video relative">
                    <iframe
                      src="https://www.youtube.com/embed/HAnw168huqA"
                      title="Communication Skills"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                  <CardHeader>
                    <Badge variant="secondary">12 min</Badge>
                    <CardTitle className="text-lg">Communication Skills Everyone Must Know</CardTitle>
                    <CardDescription>Essential tips for effective communication</CardDescription>
                  </CardHeader>
                </Card>
                <Card className="overflow-hidden">
                  <div className="aspect-video relative">
                    <iframe
                      src="https://www.youtube.com/embed/JwjAAgGi-90"
                      title="Vocabulary Building"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                    />
                  </div>
                  <CardHeader>
                    <Badge variant="secondary">10 min</Badge>
                    <CardTitle className="text-lg">Build Your Vocabulary Fast</CardTitle>
                    <CardDescription>Techniques to expand your word power</CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}
