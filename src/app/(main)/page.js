export default function Home() {
  return (
    <div className="">
      <section className="flex min-h-[80vh] items-center justify-center px-4 py-16">
        <div className="mx-auto max-w-md text-center">
          {/* Chat Illustration */}
          <div className="relative mx-auto mb-8 flex h-56 w-full items-center justify-center">
            <div className="absolute h-48 w-48 rounded-full bg-red-50" />

            <div className="relative flex items-center gap-3">
              <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-red-100 text-4xl">
                💬
              </div>

              <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-red-500 text-5xl shadow-xl shadow-red-200">
                ❤️
              </div>

              <div className="absolute -right-3 -top-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-xl text-white">
                ✓
              </div>
            </div>
          </div>

          {/* Content */}
          <h1 className="text-3xl  font-bold text-red-600 md:text-5xl">
            Chat Privately
          </h1>

          <p className="mx-auto mt-4  text-base leading-7 text-gray-500">
            Connect with your favorite people and share your thoughts. Your
            conversations, your privacy, your Chupchap.
          </p>

          {/* Button */}
          <a
            href="/findpeople"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-red-500 px-10 py-4 font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-600"
          >
            Start Chatting
          </a>
        </div>
      </section>
    </div>
  );
}
