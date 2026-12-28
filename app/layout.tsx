import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { LearningProgressProvider } from "@/hooks/useLearningProgress";
import { AppShell } from "@/components/layout/AppShell";

export const metadata: Metadata = {
  title: "NLP Experiential Learning Platform | B22EHS522",
  description:
    "Interactive static experiential learning platform for Natural Language Processing (B22EHS522), B.Tech V Semester — featuring 4 units, 47 topic modules, interactive NLP playground, 10 Python lab experiments, downloadable Colab notebooks, and self-assessment quizzes.",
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
