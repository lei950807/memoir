export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <section className="flex max-w-xl flex-col items-center text-center gap-8">
        <div className="space-y-6">
          <p className="text-3xl leading-relaxed sm:text-4xl">
            今天，我们可以慢慢聊一聊过去的事。
          </p>
          <p className="text-xl leading-relaxed text-warm-ink/80 sm:text-2xl">
            不着急，也不用想得很清楚。
          </p>
        </div>
        <button
          type="button"
          className="rounded-full bg-warm-ink px-10 py-5 text-xl text-warm-sand shadow-sm transition duration-200 hover:scale-[1.01]"
        >
          我们开始吧
        </button>
      </section>
    </main>
  );
}
