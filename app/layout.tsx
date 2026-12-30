import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { LearningProgressProvider } from "@/hooks/useLearningProgress";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "NLP Experiential Learning Platform | B24EA0602 & B24EA0604",
  description:
    "Interactive static experiential learning platform for Natural Language Processing Theory (B24EA0602) and Laboratory (B24EA0604), B.Tech VI Semester — featuring 4 theory units (52 topics), 12 Python lab experiments, self-learning exercises, interactive NLP playground, downloadable Colab notebooks, and self-assessment quizzes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LearningProgressProvider>
          <AppShell>{children}</AppShell>
        </LearningProgressProvider>
      </body>
    </html>
  );
}
