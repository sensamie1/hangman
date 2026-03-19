import type { Metadata } from "next"
import { ThemeProvider } from "@/context/ThemeContext"

export const metadata: Metadata = {
  title: "Bible Hangman",
  description: "Guess Bible characters and places",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}