"use client";

import { useState, type FormEvent } from "react";
import { ArrowUp, Bot, Sparkles, User, RotateCcw } from "lucide-react";

type Message = {
  id: number;
  role: "user" | "assistant";
  content: string;
};

const suggestedQuestions = [
  "How is my revenue performing?",
  "What is happening with customer growth?",
  "Compare revenue and expenses",
  "What should I focus on next?",
];

function getDemoResponse(question: string): string {
  const normalized = question.toLowerCase();

  if (
    normalized.includes("revenue") &&
    (normalized.includes("expense") || normalized.includes("profit"))
  ) {
    return "In the illustrative dataset, December revenue is $43,000 and expenses are $24,000. That leaves a $19,000 difference. Revenue has increased from $25,500 in June, while expenses have increased from $15,100. Revenue is growing faster over this period, which is a positive trend in this sample.";
  }

  if (normalized.includes("customer") || normalized.includes("acquisition")) {
    return "The sample workspace reports 8,429 customers, up 8.2% from the previous month. A useful next step would be to segment customers by acquisition channel and compare conversion and retention rates. Those breakdowns are not currently included in this demo dataset.";
  }

  if (normalized.includes("revenue") || normalized.includes("sales")) {
    return "Revenue shows an upward trend in the illustrative monthly dataset. It grows from $18,500 in January to $43,000 in December. The final six months show particularly strong momentum. You could investigate which products and customer segments are contributing most to this increase.";
  }

  if (
    normalized.includes("focus") ||
    normalized.includes("next") ||
    normalized.includes("recommend")
  ) {
    return "Based on the sample figures, I'd investigate three areas: first, identify the products driving revenue growth; second, understand customer acquisition and retention; third, monitor expenses as revenue scales. These are suggested areas for investigation, not conclusions from a complete business dataset.";
  }

  return "I can help explore the illustrative AURA business dataset. Try asking about revenue performance, customer growth, expenses or business priorities. The current experience uses predefined demo responses rather than a connected AI model.";
}

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hello Jordan! I'm your AURA business intelligence assistant. I can help you explore the sample workspace data, understand business trends and identify areas worth investigating. What would you like to know?",
  },
];

export function AIChatPanel() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");

  function sendMessage(message: string) {
    const question = message.trim();

    if (!question) return;

    const userMessage: Message = {
      // eslint-disable-next-line react-hooks/purity
      id: Date.now(),
      role: "user",
      content: question,
    };

    const assistantMessage: Message = {
      // eslint-disable-next-line react-hooks/purity
      id: Date.now() + 1,
      role: "assistant",
      content: getDemoResponse(question),
    };

    setMessages((current) => [...current, userMessage, assistantMessage]);

    setInput("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendMessage(input);
  }

  function resetConversation() {
    setMessages(initialMessages);
    setInput("");
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
            <Sparkles size={19} />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900">Ask AURA</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              Business intelligence assistant
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={resetConversation}
          className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <RotateCcw size={14} />
          <span className="hidden sm:inline">New conversation</span>
        </button>
      </div>

      <div
        aria-live="polite"
        aria-label="Conversation"
        className="flex min-h-[340px] max-h-[520px] flex-col gap-5 overflow-y-auto bg-slate-50/60 p-5 sm:p-6"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex gap-3 ${
              message.role === "user" ? "flex-row-reverse" : "flex-row"
            }`}
          >
            <div
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                message.role === "assistant"
                  ? "bg-violet-100 text-violet-700"
                  : "bg-slate-200 text-slate-700"
              }`}
            >
              {message.role === "assistant" ? (
                <Bot size={17} />
              ) : (
                <User size={17} />
              )}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                message.role === "assistant"
                  ? "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                  : "rounded-tr-sm bg-slate-950 text-white"
              }`}
            >
              {message.content}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-slate-100 p-5 sm:p-6">
        <p className="mb-3 text-xs font-medium text-slate-500">
          Suggested questions
        </p>

        <div className="mb-5 flex flex-wrap gap-2">
          {suggestedQuestions.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => sendMessage(question)}
              className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700"
            >
              {question}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-2 pl-4 shadow-sm transition-colors focus-within:border-violet-300 focus-within:ring-2 focus-within:ring-violet-100"
        >
          <input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask anything about your business..."
            aria-label="Ask AURA a question"
            className="min-w-0 flex-1 bg-transparent py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
          />

          <button
            type="submit"
            disabled={!input.trim()}
            aria-label="Send message"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-violet-600 text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUp size={18} />
          </button>
        </form>

        <p className="mt-3 text-center text-[11px] text-slate-400">
          Demo assistant · Responses are predefined and not generated by a live
          AI model.
        </p>
      </div>
    </section>
  );
}
