export function Footer() {
  return (
    <footer className="w-full border-t border-border bg-background">
      <div className="container flex h-16 items-center justify-between py-4">
        <p className="text-sm text-muted-foreground">
          © 2025 Dialog Engineering. Building with small steps and deep understanding.
        </p>
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Twitter
          </a>
        </div>
      </div>
    </footer>
  )
}
