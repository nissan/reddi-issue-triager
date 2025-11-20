import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Header } from '@/components/layout/Header'
import { Main } from '@/components/layout/Main'
import { Footer } from '@/components/layout/Footer'

export const metadata = {
  title: 'Dialog Engineering UI',
  description: 'A dialog-based interface built with Next.js and FastAPI',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <Main>{children}</Main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
