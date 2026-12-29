import Landscape from "../components/Landscape";

const Cloud = ({ className, shade = "#fff" }: { className: string; shade?: string }) => (
  <svg viewBox="0 0 300 130" className={`absolute ${className}`}>
    <path d="M44 122C2 122-4 74 34 66 30 30 78 14 100 40 118-4 190-2 200 44 236 28 268 54 256 82 300 88 296 122 262 122Z" fill={shade} />
  </svg>
);

/** A runway seen from above. */
function Runway() {
  const bars = "h-[calc(var(--plane)*0.24)] w-[74%] bg-[repeating-linear-gradient(90deg,#fff_0_6%,transparent_6%_13.4%)]";
  return (
    <div className="absolute inset-y-0 left-1/2 flex w-[calc(var(--plane)*0.62)] -translate-x-1/2 flex-col items-center justify-between border-x-[3px] border-white bg-[#30353d] py-3">
      <span className={bars} />
      <span className="my-4 w-1 flex-1 bg-[repeating-linear-gradient(180deg,#fff_0_2rem,transparent_2rem_3.4rem)]" />
      <span className={bars} />
    </div>
  );
}

/** A wavy coastline seen from above: land, a strip of beach, then water. */
const Coast = ({ land, beach, flip }: { land: string; beach: string; flip?: boolean }) => (
  <svg viewBox="0 0 1440 170" preserveAspectRatio="none" className={`absolute left-0 h-[clamp(5rem,12vw,11rem)] w-full ${flip ? "bottom-[-1px] -scale-y-100" : "top-[-1px]"}`}>
    <path d="M0 0H1440V120C1300 168 1180 96 1020 126 860 156 760 92 600 122 440 152 300 104 170 138 100 156 40 140 0 128Z" fill="#fff" fillOpacity=".45" />
    <path d="M0 0H1440V98C1300 146 1180 74 1020 104 860 134 760 70 600 100 440 130 300 82 170 116 100 134 40 118 0 106Z" fill={beach} />
    <path d="M0 0H1440V66C1300 112 1180 44 1020 74 860 102 760 40 600 70 440 98 300 52 170 86 100 102 40 86 0 76Z" fill={land} />
  </svg>
);

/** The way from Kerala to Canada, in pictures only: the bus reaches the airport, a plane crosses the sea, a car drives on. */
export default function Flight() {
  return (
    <>
      <section id="airport" aria-hidden className="tone-forest relative">
        <Landscape land="airport" />
        <div className="relative h-[24rem] sm:h-[30rem]"><i data-road="kerala" className="absolute top-44 right-[calc(var(--lane)*0.47)] bottom-0 w-0 sm:top-64" /></div>
        <div className="relative h-[calc(var(--plane)*1.5+3rem)] border-y-4 border-white/60 bg-[#4a515b]">
          <span className="absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-kerala-yellow" />
          <i data-road="kerala" className="absolute top-0 right-[calc(var(--lane)*0.47)] h-[calc(50%+var(--bus)*1.1)] w-0" />
        </div>
        <div className="relative h-[34svh]">
          <Runway />
          <i data-road="flight" className="absolute top-[calc(var(--plane)*-0.75-1.5rem)] bottom-0 left-1/2 w-0" />
        </div>
      </section>

      <section id="flight" aria-hidden className="relative h-[130svh] overflow-hidden bg-[linear-gradient(180deg,var(--color-kerala-cyan),var(--color-kerala-blue)_38%,#2f7fb4_70%,var(--color-canada-ice))]">
        <Coast land="var(--color-kerala-forest)" beach="var(--color-ksrtc-cream)" />
        <Cloud className="top-[24%] left-[-7%] w-[42vw]" />
        <Cloud className="top-[34%] right-[-8%] w-[34vw]" shade="#e3f3fb" />
        <Cloud className="top-[56%] left-[8%] w-[22vw]" shade="#e3f3fb" />
        <Cloud className="top-[62%] right-[-5%] w-[40vw]" />
        <i data-road="flight" className="absolute top-[34%] left-[62%] h-[5%] w-0" />
        <i data-road="flight" className="absolute top-[64%] left-[40%] h-[5%] w-0" />
        <Coast flip land="var(--color-canada-snow)" beach="#e3eef4" />
      </section>

      <section id="arrival" aria-hidden className="tone-frost relative pb-[calc(var(--hill-h)+9rem)]">
        <div className="relative h-[42svh]">
          <Runway />
          <i data-road="flight" className="absolute top-0 bottom-[calc(var(--plane)*-0.75)] left-1/2 w-0" />
        </div>
        <div className="relative h-[calc(var(--plane)*1.5+3rem)] border-y-4 border-white bg-[#4a515b]">
          <i data-road="canada" className="absolute top-1/2 bottom-0 left-[18%] w-0" />
        </div>
      </section>
    </>
  );
}
