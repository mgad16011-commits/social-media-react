
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function Loading() {
  return (
    <div className="min-h-screen bg-[#FAF7FC] py-8 px-3 sm:px-5">
      <div className="max-w-2xl mx-auto space-y-5">

        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white border border-[#EADCF3] rounded-3xl p-4 sm:p-5 shadow-sm"
          >
            {/* Profile */}
            <div className="flex items-center gap-3 mb-5">
              <Skeleton
                circle
                width={48}
                height={48}
              />

              <div className="flex-1 space-y-2">
                <Skeleton width="35%" height={15} />
                <Skeleton width="22%" height={12} />
              </div>

              <Skeleton width={25} height={20} />
            </div>

            {/* Post Text */}
            <div className="space-y-2 mb-4">
              <Skeleton width="95%" height={14} />
              <Skeleton width="70%" height={14} />
            </div>

            {/* Post Image */}
            <Skeleton
              width="100%"
              height={300}
              borderRadius={18}
            />

            {/* Actions */}
            <div className="flex items-center justify-between mt-5">
              <div className="flex gap-5">
                <Skeleton width={55} height={20} />
                <Skeleton width={55} height={20} />
              </div>

              <Skeleton width={65} height={20} />
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}
