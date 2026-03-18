import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Inter, Space_Grotesk } from "next/font/google"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Amplitude } from "@/amplitude"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
})

export const metadata: Metadata = {
  title: {
    default: "MXC Academy - Launch Your Tech Career",
    template: "%s | MXC Academy",
  },
  description:
    "Master in-demand digital skills with industry-relevant courses, expert mentors, and hands-on projects. Start your career in AI, Cybersecurity, Development, Design, and more.",
}

export const viewport: Viewport = {
  themeColor: "#2563eb",
  userScalable: true,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} font-sans antialiased`}
      >
        <Amplitude />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Script
          id="tawk-to"
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              var Tawk_API=Tawk_API||{}, Tawk_LoadStart=new Date();
              (function(){
                var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
                s1.async=true;
                s1.src='https://embed.tawk.to/699200c173d8cb1c357e2511/1jhh55t3o';
                s1.charset='UTF-8';
                s1.setAttribute('crossorigin','*');
                s0.parentNode.insertBefore(s1,s0);
              })();
            `,
          }}
        />
      </body>
    </html>
  )
}
