import { Geist, Geist_Mono, Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { GlimmIntro } from "@/components/glimm-intro"
import { cn } from "@/lib/utils";

const geistHeading = Geist({subsets:['latin'],variable:'--font-heading'});

const inter = Inter({subsets:['latin'],variable:'--font-sans'})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn("antialiased", fontMono.variable, "font-sans", inter.variable, geistHeading.variable)}
    >
      <head>
        {/* Page views go to our own Plausible (data.amajor.ai): no cookies, live site only. */}
        {process.env.VERCEL_ENV === "production" && (
          <script
            data-domain="skills.amajor.ai"
            defer
            src="https://data.amajor.ai/js/script.outbound-links.js"
          />
        )}
      </head>
      <body>
        <ThemeProvider>
          {/* <GlimmIntro /> */}
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
