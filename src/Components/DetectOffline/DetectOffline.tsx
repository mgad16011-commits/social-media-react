
import { MdWifiOff } from "react-icons/md";

export default function DetectOffline() {
  return (
    <div className="fixed inset-0 z-10 flex items-center justify-center bg-[#080510]/85 backdrop-blur-xl p-5">

      <div className="relative w-full max-w-105 overflow-hidden rounded-[28px] border border-purple-500/20 bg-[#110d1c] p-10 text-center shadow-[0_0_60px_rgba(139,92,246,0.12)]">

        {/* Purple Glow */}
        <div className="absolute -top-24 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-purple-600/20 blur-[70px]" />

        {/* Icon */}
        <div className="relative mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-purple-400/20 bg-purple-500/10 shadow-[0_0_30px_rgba(139,92,246,0.12)]">
          <MdWifiOff className="text-4xl text-purple-400" />
        </div>

        {/* Content */}
        <h1 className="mb-3 text-2xl font-bold tracking-tight text-white">
          Connection Lost
        </h1>

        <p className="mx-auto max-w-75 text-sm leading-7 text-purple-100/50">
          It seems you've lost your internet connection.
          Please check your network and try again.
        </p>

        {/* Divider */}
        <div className="my-8 h-px bg-linear-to-r from-transparent via-purple-500/30 to-transparent" />

        {/* Status */}
        <div className="flex items-center justify-center gap-2">
          <span className="h-2 w-2 rounded-full bg-purple-400 animate-pulse" />
          <span className="text-xs font-medium tracking-wide text-purple-300/70">
            Waiting for connection...
          </span>
        </div>

      </div>
    </div>
  );
}

