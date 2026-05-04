import Link from "next/link"
import { MessageCircle, Mic, Ear, PenTool, BookOpen, Languages, HelpCircle } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <MessageCircle className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold text-foreground">CommSkill Pro</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your comprehensive platform for improving communication skills and building a stronger vocabulary.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Skills</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/speaking" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Mic className="h-4 w-4" /> Speaking Skills
              </Link>
              <Link href="/listening" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Ear className="h-4 w-4" /> Listening Skills
              </Link>
              <Link href="/writing" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <PenTool className="h-4 w-4" /> Writing Skills
              </Link>
            </nav>
          </div>

          {/* Tools */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Tools</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/vocabulary" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Vocabulary Builder
              </Link>
              <Link href="/translation" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <Languages className="h-4 w-4" /> Translation Tool
              </Link>
              <Link href="/quiz" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-2">
                <HelpCircle className="h-4 w-4" /> Take a Quiz
              </Link>
            </nav>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Resources</h3>
            <nav className="flex flex-col gap-2">
              <span className="text-sm text-muted-foreground">Video Tutorials</span>
              <span className="text-sm text-muted-foreground">Practice Exercises</span>
              <span className="text-sm text-muted-foreground">Email Templates</span>
              <span className="text-sm text-muted-foreground">Resume Tips</span>
            </nav>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} CommSkill Pro. All rights reserved. Built to help you communicate better.
          </p>
        </div>
      </div>
    </footer>
  )
}
