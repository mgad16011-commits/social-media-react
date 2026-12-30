
import dayjs from "dayjs";
import type { PostType } from "../../Types/Post.Type";

export default function SharePreview({post}:{post:PostType}) {
  return (
    <div className="w-full mt-3">

      <div className="relative bg-white rounded-2xl border-2 border-[#EADCF3] overflow-hidden shadow-sm shadow-[#C69BE8]/10 transition-all duration-300 hover:border-[#D995C7]">

        {/* Top accent */}
        <div className="h-1 bg-linear-to-r from-[#F1E7F7] via-[#A56BC5] to-[#D995C7]" />

        {/* Header */}
        <div className="flex items-center gap-3 p-4 sm:p-5">

          <img
            src={post?.user?.photo}
            alt={post?.user?.name}
            className="size-11 rounded-full object-cover ring-2 ring-[#F1E7F7] ring-offset-2 shrink-0"
          />

          <div className="flex-1 min-w-0">
            <h6 className="text-sm font-bold text-[#76518F] truncate">
              {post?.user?.name}
            </h6>

            <div className="flex items-center flex-wrap gap-2 mt-1">
              <span className="text-xs text-[#B5AAB9]">
                @{post?.user?.username}
              </span>

              <span className="size-1 rounded-full bg-[#D995C7]" />

              <span className="text-xs text-[#B5AAB9]">
                {dayjs(post?.createdAt).fromNow()}
              </span>
            </div>
          </div>

        </div>

        {/* Body */}
        {post?.body && (
          <div className="px-4 sm:px-5 pb-4">
            <p className="text-sm sm:text-base text-[#6F6475] leading-7 font-medium whitespace-pre-wrap wrap-break-word ">
              {post?.body}
            </p>
          </div>
        )}

        {/* Image */}
        {post?.image && (
          <div className="px-3 sm:px-4 pb-4">
            <div className="rounded-xl overflow-hidden bg-[#F1E7F7] border border-[#EADCF3]">
              <img
                src={post?.image}
                alt={post?.body}
                className="w-full max-h-100 object-cover"
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="px-4 py-3 bg-[#F1E7F7]/60 border-t border-[#EADCF3] flex items-center gap-2">
          <div className="flex items-center justify-center size-7 rounded-full bg-[#EADCF3]">
            <span className="text-[#A56BC5] text-sm">↗</span>
          </div>

          <span className="text-xs font-semibold text-[#965DB5]">
            Shared Post
          </span>
        </div>

      </div>
    </div>
  );
}
