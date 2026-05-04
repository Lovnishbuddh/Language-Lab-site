"use client"

import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { useState } from "react"
import { 
  Languages, 
  ArrowLeftRight,
  Copy,
  Check,
  Volume2,
  Trash2,
  History,
  Globe
} from "lucide-react"

const languages = [
  { code: "en", name: "English", flag: "🇬🇧" },
  { code: "es", name: "Spanish", flag: "🇪🇸" },
  { code: "fr", name: "French", flag: "🇫🇷" },
  { code: "de", name: "German", flag: "🇩🇪" },
  { code: "it", name: "Italian", flag: "🇮🇹" },
  { code: "pt", name: "Portuguese", flag: "🇵🇹" },
  { code: "ru", name: "Russian", flag: "🇷🇺" },
  { code: "ja", name: "Japanese", flag: "🇯🇵" },
  { code: "ko", name: "Korean", flag: "🇰🇷" },
  { code: "zh", name: "Chinese", flag: "🇨🇳" },
  { code: "ar", name: "Arabic", flag: "🇸🇦" },
  { code: "hi", name: "Hindi", flag: "🇮🇳" },
  { code: "nl", name: "Dutch", flag: "🇳🇱" },
  { code: "pl", name: "Polish", flag: "🇵🇱" },
  { code: "tr", name: "Turkish", flag: "🇹🇷" },
]

interface TranslationHistory {
  id: string
  sourceText: string
  translatedText: string
  sourceLang: string
  targetLang: string
  timestamp: Date
}

export default function TranslationPage() {
  const [sourceText, setSourceText] = useState("")
  const [translatedText, setTranslatedText] = useState("")
  const [sourceLang, setSourceLang] = useState("en")
  const [targetLang, setTargetLang] = useState("es")
  const [isTranslating, setIsTranslating] = useState(false)
  const [copied, setCopied] = useState(false)
  const [history, setHistory] = useState<TranslationHistory[]>([])

  const swapLanguages = () => {
    setSourceLang(targetLang)
    setTargetLang(sourceLang)
    setSourceText(translatedText)
    setTranslatedText(sourceText)
  }

  const handleTranslate = async () => {
    if (!sourceText.trim()) return
    
    setIsTranslating(true)
    
    try {
      // Using MyMemory Translation API (free, no API key required)
      const response = await fetch(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(sourceText)}&langpair=${sourceLang}|${targetLang}`
      )
      const data = await response.json()
      
      if (data.responseStatus === 200 && data.responseData) {
        const translated = data.responseData.translatedText
        setTranslatedText(translated)
        
        // Add to history
        const newEntry: TranslationHistory = {
          id: Date.now().toString(),
          sourceText,
          translatedText: translated,
          sourceLang,
          targetLang,
          timestamp: new Date()
        }
        setHistory(prev => [newEntry, ...prev.slice(0, 9)])
      } else {
        setTranslatedText("Translation failed. Please try again.")
      }
    } catch {
      setTranslatedText("Translation service unavailable. Please try again later.")
    } finally {
      setIsTranslating(false)
    }
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(translatedText)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const speakText = (text: string, lang: string) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    speechSynthesis.speak(utterance)
  }

  const clearText = () => {
    setSourceText("")
    setTranslatedText("")
  }

  const loadFromHistory = (entry: TranslationHistory) => {
    setSourceText(entry.sourceText)
    setTranslatedText(entry.translatedText)
    setSourceLang(entry.sourceLang)
    setTargetLang(entry.targetLang)
  }

  const getLanguageName = (code: string) => {
    return languages.find(l => l.code === code)?.name || code
  }

  const getLanguageFlag = (code: string) => {
    return languages.find(l => l.code === code)?.flag || "🌐"
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-gradient-to-br from-chart-5/10 via-transparent to-primary/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-chart-5/10 text-chart-5 text-sm font-medium">
                <Languages className="h-4 w-4" />
                Translation Tool
              </div>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground leading-tight text-balance">
                Translate <span className="text-chart-5">Any Language</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Instantly translate text between multiple languages. Break down language barriers and communicate globally.
              </p>
            </div>
          </div>
        </section>

        {/* Translator */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              {/* Language Selectors */}
              <div className="flex flex-col md:flex-row items-center gap-4 mb-6">
                <div className="flex-1 w-full">
                  <label className="block text-sm font-medium text-foreground mb-2">From</label>
                  <select
                    value={sourceLang}
                    onChange={(e) => setSourceLang(e.target.value)}
                    className="w-full h-11 px-3 rounded-md border border-input bg-background text-foreground"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>

                <Button
                  variant="outline"
                  size="icon"
                  onClick={swapLanguages}
                  className="mt-6 md:mt-6"
                  aria-label="Swap languages"
                >
                  <ArrowLeftRight className="h-4 w-4" />
                </Button>

                <div className="flex-1 w-full">
                  <label className="block text-sm font-medium text-foreground mb-2">To</label>
                  <select
                    value={targetLang}
                    onChange={(e) => setTargetLang(e.target.value)}
                    className="w-full h-11 px-3 rounded-md border border-input bg-background text-foreground"
                  >
                    {languages.map((lang) => (
                      <option key={lang.code} value={lang.code}>
                        {lang.flag} {lang.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Text Areas */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Source */}
                <Card>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">
                        {getLanguageFlag(sourceLang)} {getLanguageName(sourceLang)}
                      </CardTitle>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => speakText(sourceText, sourceLang)}
                          disabled={!sourceText}
                          aria-label="Speak source text"
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={clearText}
                          disabled={!sourceText}
                          aria-label="Clear text"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      placeholder="Enter text to translate..."
                      value={sourceText}
                      onChange={(e) => setSourceText(e.target.value)}
                      className="min-h-[200px] resize-none border-0 p-0 focus-visible:ring-0 text-lg"
                    />
                    <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
                      <span className="text-sm text-muted-foreground">
                        {sourceText.length} characters
                      </span>
                      <Button onClick={handleTranslate} disabled={!sourceText.trim() || isTranslating}>
                        {isTranslating ? "Translating..." : "Translate"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Target */}
                <Card className="bg-muted/30">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-sm font-medium">
                        {getLanguageFlag(targetLang)} {getLanguageName(targetLang)}
                      </CardTitle>
                      <div className="flex items-center gap-1">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => speakText(translatedText, targetLang)}
                          disabled={!translatedText}
                          aria-label="Speak translated text"
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={handleCopy}
                          disabled={!translatedText}
                          aria-label="Copy translation"
                        >
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="min-h-[200px] text-lg text-foreground whitespace-pre-wrap">
                      {isTranslating ? (
                        <span className="text-muted-foreground">Translating...</span>
                      ) : translatedText || (
                        <span className="text-muted-foreground">Translation will appear here...</span>
                      )}
                    </div>
                    <div className="pt-4 border-t border-border mt-4">
                      <span className="text-sm text-muted-foreground">
                        {translatedText.length} characters
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* History */}
        {history.length > 0 && (
          <section className="py-12 bg-card border-y border-border">
            <div className="container mx-auto px-4">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-2 mb-6">
                  <History className="h-5 w-5 text-muted-foreground" />
                  <h2 className="text-xl font-semibold text-foreground">Recent Translations</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {history.map((entry) => (
                    <Card 
                      key={entry.id} 
                      className="cursor-pointer hover:border-primary/50 transition-colors"
                      onClick={() => loadFromHistory(entry)}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                          <span>{getLanguageFlag(entry.sourceLang)} {getLanguageName(entry.sourceLang)}</span>
                          <ArrowLeftRight className="h-3 w-3" />
                          <span>{getLanguageFlag(entry.targetLang)} {getLanguageName(entry.targetLang)}</span>
                        </div>
                        <p className="text-sm text-foreground truncate">{entry.sourceText}</p>
                        <p className="text-sm text-muted-foreground truncate mt-1">{entry.translatedText}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Supported Languages */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  <Globe className="h-4 w-4" />
                  Global Support
                </div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Supported Languages</h2>
                <p className="text-muted-foreground">
                  Translate between 15+ languages with instant results.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {languages.map((lang) => (
                  <Card key={lang.code} className="text-center hover:border-primary/50 transition-colors">
                    <CardContent className="p-4">
                      <span className="text-3xl mb-2 block">{lang.flag}</span>
                      <span className="text-sm font-medium text-foreground">{lang.name}</span>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tips */}
        <section className="py-16 bg-chart-5/5">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <h2 className="text-2xl font-bold text-foreground mb-8 text-center">Translation Tips</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Keep sentences simple for better accuracy",
                  "Check context-specific translations",
                  "Review translations for technical terms",
                  "Use the audio feature to check pronunciation",
                  "Break long texts into smaller chunks",
                  "Double-check important translations"
                ].map((tip, index) => (
                  <div key={index} className="flex items-center gap-3 bg-card p-4 rounded-lg border border-border">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-chart-5/10 text-chart-5 font-bold text-sm">
                      {index + 1}
                    </span>
                    <span className="text-foreground">{tip}</span>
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
