import { getFeedback } from "@/lib/actions";
import FeedbackForm from "@/components/FeedbackForm";

export default async function Home() {
  const feedback = await getFeedback();

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 dark:bg-black font-sans">
      <main className="w-full max-w-2xl flex flex-col gap-6 py-16 px-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-gray-900 dark:text-zinc-50">
            Feedback
          </h1>
          <p className="mt-1 text-sm text-gray-500 dark:text-zinc-400">
            We'd love to hear what you think.
          </p>
        </div>
        <FeedbackForm initial={feedback} />
      </main>
    </div>
  );
}
