import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: 'Ghulam Mustafa | AI Engineer & Data Science Graduate',
  description: 'Portfolio of Ghulam Mustafa, a Data Science graduate building applied AI, machine-learning applications, and Python backend systems.',
  keywords: ['AI Engineer', 'Machine Learning', 'Generative AI', 'Python', 'FastAPI', 'Data Science', 'LLM Applications'],
  authors: [{ name: 'Ghulam Mustafa' }],
  openGraph: {
    title: 'Ghulam Mustafa | AI Engineer',
    description: 'Applied AI, machine learning, and backend engineering projects.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ghulam Mustafa | AI Engineer',
    description: 'Applied AI, machine learning, and backend engineering projects.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
