"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { 
  BookOpen, 
  Search, 
  Volume2, 
  Star,
  Shuffle,
  ChevronDown,
  ChevronUp,
  Lightbulb
} from "lucide-react"

interface VocabularyWord {
  word: string
  pronunciation: string
  partOfSpeech: string
  definition: string
  example: string
  synonyms: string[]
  category: string
}

const vocabularyWords: VocabularyWord[] = [
  {
    word: "Articulate",
    pronunciation: "/ɑːrˈtɪkjʊleɪt/",
    partOfSpeech: "adjective/verb",
    definition: "Having or showing the ability to speak fluently and coherently; to express clearly.",
    example: "She was able to articulate her ideas clearly during the presentation.",
    synonyms: ["eloquent", "fluent", "expressive"],
    category: "Communication"
  },
  {
    word: "Eloquent",
    pronunciation: "/ˈeləkwənt/",
    partOfSpeech: "adjective",
    definition: "Fluent or persuasive in speaking or writing.",
    example: "The eloquent speaker captivated the entire audience.",
    synonyms: ["articulate", "expressive", "persuasive"],
    category: "Communication"
  },
  {
    word: "Pragmatic",
    pronunciation: "/præɡˈmætɪk/",
    partOfSpeech: "adjective",
    definition: "Dealing with things sensibly and realistically in a way that is based on practical considerations.",
    example: "We need a pragmatic approach to solve this problem.",
    synonyms: ["practical", "realistic", "sensible"],
    category: "Business"
  },
  {
    word: "Meticulous",
    pronunciation: "/məˈtɪkjʊləs/",
    partOfSpeech: "adjective",
    definition: "Showing great attention to detail; very careful and precise.",
    example: "Her meticulous planning ensured the event was a success.",
    synonyms: ["thorough", "careful", "precise"],
    category: "Work"
  },
  {
    word: "Innovative",
    pronunciation: "/ˈɪnəveɪtɪv/",
    partOfSpeech: "adjective",
    definition: "Featuring new methods; advanced and original.",
    example: "The company is known for its innovative products.",
    synonyms: ["creative", "original", "inventive"],
    category: "Business"
  },
  {
    word: "Collaborate",
    pronunciation: "/kəˈlæbəreɪt/",
    partOfSpeech: "verb",
    definition: "To work jointly on an activity or project.",
    example: "We need to collaborate with other teams to achieve our goals.",
    synonyms: ["cooperate", "partner", "team up"],
    category: "Work"
  },
  {
    word: "Empathy",
    pronunciation: "/ˈempəθi/",
    partOfSpeech: "noun",
    definition: "The ability to understand and share the feelings of another.",
    example: "Showing empathy helps build stronger relationships.",
    synonyms: ["understanding", "compassion", "sensitivity"],
    category: "Communication"
  },
  {
    word: "Resilient",
    pronunciation: "/rɪˈzɪliənt/",
    partOfSpeech: "adjective",
    definition: "Able to recover quickly from difficulties; tough.",
    example: "Resilient leaders adapt well to changing circumstances.",
    synonyms: ["adaptable", "flexible", "tough"],
    category: "Personal"
  },
  {
    word: "Facilitate",
    pronunciation: "/fəˈsɪlɪteɪt/",
    partOfSpeech: "verb",
    definition: "To make an action or process easy or easier.",
    example: "The new software will facilitate better communication.",
    synonyms: ["enable", "assist", "help"],
    category: "Business"
  },
  {
    word: "Concise",
    pronunciation: "/kənˈsaɪs/",
    partOfSpeech: "adjective",
    definition: "Giving a lot of information clearly and in few words.",
    example: "Please provide a concise summary of the report.",
    synonyms: ["brief", "succinct", "to the point"],
    category: "Communication"
  },
  {
    word: "Ambiguous",
    pronunciation: "/æmˈbɪɡjuəs/",
    partOfSpeech: "adjective",
    definition: "Open to more than one interpretation; not having one obvious meaning.",
    example: "The contract language was ambiguous and needed clarification.",
    synonyms: ["unclear", "vague", "equivocal"],
    category: "Communication"
  },
  {
    word: "Diligent",
    pronunciation: "/ˈdɪlɪdʒənt/",
    partOfSpeech: "adjective",
    definition: "Having or showing care and conscientiousness in one's work or duties.",
    example: "Her diligent efforts resulted in a promotion.",
    synonyms: ["hardworking", "industrious", "conscientious"],
    category: "Work"
  },
]

const categories = ["All", "Communication", "Business", "Work", "Personal"]

function WordCard({ word, expanded, onToggle }: { word: VocabularyWord; expanded: boolean; onToggle: () => void }) {
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(word.word)
    utterance.lang = 'en-US'
    speechSynthesis.speak(utterance)
  }

  return (
    <Card className={`transition-all duration-300 ${expanded ? 'border-primary shadow-lg' : 'hover:shadow-md'}`}>
      <CardHeader className="cursor-pointer" onClick={onToggle}>
        <div className="flex items-start justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <CardTitle className="text-xl">{word.word}</CardTitle>
              <Button 
                variant="ghost" 
                size="icon" 
                className="h-8 w-8"
                onClick={(e) => { e.stopPropagation(); speak() }}
                aria-label={`Pronounce ${word.word}`}
              >
                <Volume2 className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">{word.pronunciation}</p>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary">{word.category}</Badge>
            {expanded ? <ChevronUp className="h-5 w-5 text-muted-foreground" /> : <ChevronDown className="h-5 w-5 text-muted-foreground" />}
          </div>
        </div>
        <Badge className="w-fit bg-primary/10 text-primary border-0">{word.partOfSpeech}</Badge>
      </CardHeader>
      {expanded && (
        <CardContent className="space-y-4 border-t border-border pt-4">
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-1">Definition</h4>
            <p className="text-muted-foreground">{word.definition}</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-1">Example</h4>
            <p className="text-muted-foreground italic">&quot;{word.example}&quot;</p>
          </div>
          <div>
            <h4 className="font-semibold text-sm text-foreground mb-1">Synonyms</h4>
            <div className="flex flex-wrap gap-2">
              {word.synonyms.map((synonym) => (
                <Badge key={synonym} variant="outline">{synonym}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  )
}

function WordOfTheDay({ word }: { word: VocabularyWord }) {
  const speak = () => {
    const utterance = new SpeechSynthesisUtterance(word.word)
    utterance.lang = 'en-US'
    speechSynthesis.speak(utterance)
  }

  return (
    <Card className="border-2 border-accent bg-accent/5">
      <CardHeader>
        <div className="flex items-center gap-2 mb-2">
          <Star className="h-5 w-5 text-accent fill-accent" />
          <span className="text-sm font-medium text-accent">Word of the Day</span>
        </div>
        <div className="flex items-center gap-3">
          <CardTitle className="text-3xl">{word.word}</CardTitle>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={speak}
            aria-label={`Pronounce ${word.word}`}
          >
            <Volume2 className="h-5 w-5" />
          </Button>
        </div>
        <p className="text-muted-foreground">{word.pronunciation} • {word.partOfSpeech}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-foreground">{word.definition}</p>
        <div className="p-4 bg-card rounded-lg border border-border">
          <p className="text-muted-foreground italic">&quot;{word.example}&quot;</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {word.synonyms.map((synonym) => (
            <Badge key={synonym} variant="secondary">{synonym}</Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

export default function VocabularyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [expandedWord, setExpandedWord] = useState<string | null>(null)
  const [wordOfTheDay, setWordOfTheDay] = useState(vocabularyWords[0])

  const filteredWords = vocabularyWords.filter((word) => {
    const matchesSearch = word.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          word.definition.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || word.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const shuffleWordOfTheDay = () => {
    const randomIndex = Math.floor(Math.random() * vocabularyWords.length)
    setWordOfTheDay(vocabularyWords[randomIndex])
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-chart-4/10 via-transparent to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-4/10 text-chart-4 text-sm font-medium">
                <BookOpen className="h-4 w-4" />
                Vocabulary Builder
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                Expand Your <span className="text-chart-4">Word Power</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Build a stronger vocabulary with curated words, definitions, examples, and pronunciation guides. A rich vocabulary enhances all aspects of communication.
              </p>
            </div>
          </div>
        </section>

        {/* Word of the Day */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-foreground">Featured Word</h2>
                <Button variant="outline" size="sm" onClick={shuffleWordOfTheDay}>
                  <Shuffle className="mr-2 h-4 w-4" /> Random Word
                </Button>
              </div>
              <WordOfTheDay word={wordOfTheDay} />
            </div>
          </div>
        </section>

        {/* Vocabulary List */}
        <section className="py-12 bg-card border-y border-border">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    type="text"
                    placeholder="Search words..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                {filteredWords.length > 0 ? (
                  filteredWords.map((word) => (
                    <WordCard
                      key={word.word}
                      word={word}
                      expanded={expandedWord === word.word}
                      onToggle={() => setExpandedWord(expandedWord === word.word ? null : word.word)}
                    />
                  ))
                ) : (
                  <div className="text-center py-12">
                    <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No words found matching your search.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Learning Tips */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-4">Tips for Building Vocabulary</h2>
                <p className="text-muted-foreground">
                  Effective strategies to expand and retain your vocabulary.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  { title: "Read Widely", description: "Expose yourself to different genres, authors, and topics to encounter new words in context." },
                  { title: "Use New Words", description: "Practice using new vocabulary in conversation and writing within 24 hours of learning." },
                  { title: "Keep a Word Journal", description: "Write down new words with definitions, examples, and personal notes." },
                  { title: "Learn Word Roots", description: "Understanding Latin and Greek roots helps you decode unfamiliar words." },
                  { title: "Use Flashcards", description: "Create physical or digital flashcards for spaced repetition learning." },
                  { title: "Context is Key", description: "Learn words in sentences rather than isolation for better retention." },
                ].map((tip) => (
                  <Card key={tip.title} className="border-chart-4/20">
                    <CardHeader>
                      <CardTitle className="text-lg flex items-center gap-2">
                        <Lightbulb className="h-5 w-5 text-chart-4" />
                        {tip.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm">{tip.description}</p>
                    </CardContent>
                  </Card>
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
