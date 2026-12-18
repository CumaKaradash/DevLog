import type React from "react"
import ClientLayout from "./ClientLayout"

export const metadata = {
  title: "DevLog - Developer Journal",
  description: "A technical thought archive and space of digital expression for developers",
  keywords: "developer, blog, software, technology, programming",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <ClientLayout>{children}</ClientLayout>
}


import './globals.css'