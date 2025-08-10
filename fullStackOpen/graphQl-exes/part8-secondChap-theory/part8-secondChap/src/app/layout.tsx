import type { Metadata } from 'next'
import './globals.css'
import ApolloWrapper from './components/ApolloWrapper'

export const metadata: Metadata = {
  title: 'GraphQltst',
  description: 'gbc',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        <ApolloWrapper>{children}</ApolloWrapper>
      </body>
    </html>
  )
}
