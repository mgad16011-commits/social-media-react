
import { FiSearch } from "react-icons/fi";

export default function NotFound() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-[#FAF7FC] flex items-center justify-center px-4 py-10">

      {/* Background Decorations */}
      <div className="absolute -top-32 -left-32 w-80 h-80 bg-purple-200/40 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-fuchsia-200/40 rounded-full blur-3xl" />

      <div className="relative w-full max-w-2xl text-center">

        {/* 404 Illustration */}
        <div className="relative flex items-center justify-center mb-8">

          <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-purple-100/70 blur-2xl" />

          <div className="relative flex items-center justify-center gap-2 sm:gap-4">

            <span className="text-8xl sm:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-br from-[#6D28D9] to-[#C026D3]">
              4
            </span>

            <div className="relative size-24 sm:size-32 rounded-full bg-white shadow-xl shadow-purple-200/60 border border-purple-100 flex items-center justify-center">
              <div className="size-16 sm:size-24 rounded-full bg-linear-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center">
                <FiSearch className="text-4xl sm:text-5xl text-violet-600" />
              </div>
              <span className="absolute -top-2 -right-1 size-5 rounded-full bg-fuchsia-400 border-4 border-[#FAF7FC]" />
            </div>

            <span className="text-8xl sm:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-br from-[#6D28D9] to-[#C026D3]">
              4
            </span>

          </div>
        </div>

        {/* Text */}
        <div className="space-y-4">
          <p className="text-sm font-bold tracking-[0.25em] text-violet-500 uppercase">
            Oops! Page Not Found
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#342044]">
            Lost in the <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-600 to-fuchsia-500">SocialApp</span>
          </h1>

          <p className="max-w-md mx-auto text-sm sm:text-base leading-7 text-[#96869F]">
            The page you're looking for doesn't exist or may have been moved.
            Let's get you back to where the good stuff happens.
          </p>
        </div>

       

        {/* Footer */}
        <p className="mt-12 text-xs text-[#B6A8BE]">
          © 2026 Socially. All rights reserved.
        </p>

      </div>
    </div>
  );
}
