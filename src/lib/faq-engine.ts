import { faqEntries, fallbackAnswer } from "@/data/faq";

export function answerFor(question: string): string {
  const q = question.toLowerCase();
  let bestScore = 0;
  let bestAnswer = fallbackAnswer;

  for (const entry of faqEntries) {
    const score = entry.keywords.reduce((acc, kw) => (q.includes(kw) ? acc + kw.length : acc), 0);
    if (score > bestScore) {
      bestScore = score;
      bestAnswer = entry.answer;
    }
  }

  return bestAnswer;
}
