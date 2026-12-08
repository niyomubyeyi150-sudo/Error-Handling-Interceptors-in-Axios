
function RenderError({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="rounded-3xl border border-red-200 bg-red-50 px-5 py-12 text-center sm:px-10"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-2xl font-bold text-red-600">
        !
      </div>

      <h3 className="mt-4 text-xl font-bold text-gray-900">
        Something went wrong
      </h3>

      <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-red-700">
        {message}
      </p>

      <button
        type="button"
        onClick={onRetry}
        className="mt-6 rounded-full bg-[#252525] px-7 py-3 text-sm font-bold text-white transition hover:bg-[#7655d9] focus:outline-none focus:ring-2 focus:ring-[#7655d9] focus:ring-offset-2"
      >
        Try again
      </button>
    </div>
  );
}

export default RenderError;
