import type { ReactNode } from "react";

export type SignStyle = "station" | "guide" | "works" | "service" | "rule" | "school";

const STYLES: Record<SignStyle, string> = {
  station: "bg-kerala-yellow text-ink",
  guide: "bg-kerala-green text-white",
  works: "bg-kerala-red text-white",
  service: "bg-kerala-blue text-white",
  rule: "bg-white text-ink",
  school: "bg-kerala-yellow text-ink",
};

/** A section title on a road sign: with the posts it stands on. */
export default function RoadSign({ children, look }: { children: ReactNode; look: SignStyle }) {
  return (
    <div className="relative w-fit max-w-full">
      <span aria-hidden className="absolute top-1/2 -bottom-14 left-[18%] w-2.5 bg-[#8d969f] shadow-[inset_-3px_0_0_rgb(0_0_0/0.25)] sm:-bottom-20 sm:w-3.5" />
      <span aria-hidden className="absolute top-1/2 right-[18%] -bottom-14 w-2.5 bg-[#8d969f] shadow-[inset_-3px_0_0_rgb(0_0_0/0.25)] sm:-bottom-20 sm:w-3.5" />
      <div className={`relative rounded-[14px] p-1.5 sm:rounded-[20px] sm:p-2 ${STYLES[look]}`}>
        <div className="rounded-[9px] border-[3px] border-current px-5 pt-4 pb-1.5 sm:rounded-[13px] sm:border-4 sm:px-10 sm:pt-7 sm:pb-3">
          <h2 className="display text-[clamp(2.7rem,7.4vw,7rem)]">{children}</h2>
        </div>
      </div>
    </div>
  );
}
