import type { ReactNode } from "react";

/** Paper-cut views that carry one section into the next: Kerala up to the airport, Canada after it. */
export type Land = "beach" | "fort" | "theyyam" | "vallamkali" | "airport" | "toronto" | "lake" | "maple" | "winter";

interface Spot { x: number; y: number; s?: number; flip?: 1 | -1 }
const at = ({ x, y, s = 1, flip = 1 }: Spot) => `translate(${x} ${y}) scale(${s * flip} ${s})`;

export const Palm = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-3 6C2-24 4-44 16-70l5 2C11-42 8-22 6 6Z" />
    <g transform="translate(18 -69)">
      <path d="M0 0C-14-16-34-15-45 2-31-6-16-6 0 3Z" /><path d="M0 0C-10-24-28-32-42-25-26-22-12-13 0 2Z" />
      <path d="M0 0C-2-24 8-36 24-38 14-28 8-16 3 2Z" /><path d="M0 0C14-18 34-17 45-1 31-7 16-6 0 4Z" />
      <path d="M0 0C14-4 28 6 32 23 22 12 12 7-1 4Z" /><path d="M0 0C-13 0-26 9-30 25-20 14-11 9 1 4Z" />
      <circle cx="-3" cy="5" r="4" /><circle cx="4" cy="6" r="4" />
    </g>
  </g>
);

/** The red and white lighthouse beside the beach. */
const Lighthouse = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-10 6-6-74H6L10 6Z" fill="#fff" />
    <path d="M-9.4-6-8.6-22H8.6L9.4-6ZM-7.8-38-7-54H7L7.8-38ZM-10-74H10V-79H-10Z" fill="var(--color-kerala-red)" />
    <path d="M-5-79V-91H5V-79Z" fill="#ffd45e" /><path d="M-8-91 0-101 8-91Z" fill="var(--color-kerala-red)" />
  </g>
);

/** St. Angelo Fort: long laterite walls, a round bastion and an arched gate. */
const Fort = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-150 26V-26H-138V-34H-126V-26H-114V-34H-102V-26H-90V-34H-78V-26H-66V-34H-54V-26H-42V-50H-30V-42H-18V-50H-6V-42H6V-50H18V-42H30V-50H42V-26H54V-34H66V-26H78V-34H90V-26H102V-34H114V-26H126V26Z" fill="#b5502c" />
    <path d="M126 26V-40H134V-48H144V-40H154V-48H164V-40H172L178 26Z" fill="#9a3f21" />
    <path d="M-16 26V-8a16 16 0 0 1 32 0V26Z" fill="#4d1d10" />
    <path d="M-140-10h30M-96 2h34M-128 12h26M52-8h28M92 4h26M60 14h30" stroke="#8c391d" strokeWidth="3" />
  </g>
);

/** A Kerala State RTC bus from the side, waiting at the roadside. */
const Bus = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-88-54q0-8 8-8H78q8 0 10 8l4 26V-6H-88Z" fill="var(--color-ksrtc-cream)" />
    <path d="M-88-59H86l1 4H-88ZM-88-18H92V-6H-88ZM-88-30H-44L-52-18H-88ZM-30-30H92v5H-34Z" fill="var(--color-ksrtc-red)" />
    <path d="M-88-20H92" stroke="var(--color-kerala-yellow)" strokeWidth="2" />
    {[-80, -57, -34, -11, 12, 35].map((x) => <path key={x} d={`M${x}-51h18v16h-18z`} fill="#20252c" />)}
    <path d="M60-51h12v43H60z" fill="var(--color-ksrtc-red-dark)" /><path d="M76-53h11.500l3 19H76z" fill="#bfe3ee" />
    <path d="M77-52h9.500l1 5H77z" fill="#fff" />
    <path d="M-70-66H40M-70-62v-5M-40-62v-5M-10-62v-5M20-62v-5M40-62v-5" stroke="#20252c" strokeWidth="2" />
    {[-56, 42].map((x) => <g key={x}><circle cx={x} cy="-4" r="11" fill="#14171c" /><circle cx={x} cy="-4" r="4.500" fill="#c4ccd3" /></g>)}
  </g>
);

/** A kettuvallam, the thatched houseboat of the backwaters. */
const Houseboat = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-112-16C-96 4-74 8-50 8H52C78 8 100 2 116-20 96-8 80-6 56-6H-54C-80-6-96-8-112-16Z" fill="#3a2217" />
    <path d="M-62-6V-26C-62-48-46-54-30-54H28C50-54 62-44 62-24V-6Z" fill="#c98f45" />
    <path d="M-62-22H62M-60-34H60M-54-45H52" stroke="#a87231" strokeWidth="2.500" />
    <path d="M-44-6v-22h20v22zM-10-6v-22h20v22zM24-6v-22h20v22z" fill="#5b3620" />
  </g>
);

/** The high-prowed wooden boats that go out from Kannur's harbours. */
const FishingBoat = (p: Spot & { paint?: string }) => (
  <g transform={at(p)}>
    <path d="M-52-20C-36-2-22 6 0 6H20C40 4 52-10 62-32 48-20 36-14 18-14H-20C-34-14-44-16-52-20Z" fill={p.paint ?? "var(--color-kerala-red)"} />
    <path d="M-46-16C-32-9-20-9 0-9H18C36-10 48-17 58-27" stroke="var(--color-kerala-yellow)" strokeWidth="3.500" fill="none" />
    <path d="M-4-14V-62" stroke="#3a2217" strokeWidth="3" /><path d="M-1-60 32-24H-1Z" fill="#fff" />
  </g>
);

/** A traditional house with stacked, tiled gables. */
const House = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-78 26V-8H78V26Z" fill="#fff6e6" />
    <path d="M-96-6-66-36H66L96-6Z" fill="#b8431f" /><path d="M-46-34-28-58H28L46-34Z" fill="#a43816" />
    <path d="M-12-37 0-54 12-37Z" fill="#fff6e6" />
    <path d="M-82-14H82M-73-24H73" stroke="#8f2f11" strokeWidth="2" />
    <path d="M-10 26V2H10V26ZM-58 4h20v13h-20zM38 4h20v13H38z" fill="#5b3620" />
    {[-74, -28, 24, 70].map((x) => <path key={x} d={`M${x}-6h4V26h-4z`} fill="#8b5a36" />)}
  </g>
);

/** A Theyyam performer in full headdress between two torches, the night ritual Kannur is known for. */
const Theyyam = (p: Spot) => (
  <g transform={at(p)}>
    {[-62, 62].map((x) => (
      <g key={x} transform={`translate(${x} 0)`}><path d="M-2 8V-44H2V8Z" fill="#8b5a36" /><g className="flame"><path d="M0-78C10-64 9-56 7-50 5-44-5-44-7-50-9-57-4-62 0-78Z" fill="#ff8a1f" /><path d="M0-64C5-57 4-52 0-48-4-52-4-57 0-64Z" fill="#ffe07a" /></g></g>
    ))}
    <ellipse cx="0" cy="-86" rx="27" ry="37" fill="var(--color-kerala-red)" />
    <ellipse cx="0" cy="-86" rx="27" ry="37" fill="none" stroke="var(--color-kerala-yellow)" strokeWidth="4" strokeDasharray="4 3" />
    <ellipse cx="0" cy="-82" rx="17" ry="25" fill="var(--color-kerala-yellow)" /><ellipse cx="0" cy="-78" rx="12" ry="18" fill="var(--color-kerala-red)" />
    <path d="M-38 8C-34-18-22-34-14-40H14C22-34 34-18 38 8Z" fill="var(--color-kerala-red)" />
    <path d="M-35-4H35M-30-15H30M-24-26H24" stroke="var(--color-kerala-yellow)" strokeWidth="3.500" />
    <path d="M-15-38-36-24-28-14M15-38 36-24 28-14" stroke="var(--color-kerala-red)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M-13-46H13L9-32H-9Z" fill="var(--color-kerala-yellow)" />
    <circle cx="0" cy="-57" r="11" fill="var(--color-kerala-red)" /><path d="M-7-59h5M2-59h5" stroke="#fff" strokeWidth="3" /><path d="M-4-51h8" stroke="#14171c" strokeWidth="2" />
  </g>
);

/** A Kerala milestone. */
const Milestone = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-25 8V-26a25 22 0 0 1 50 0V8Z" fill="#fff" /><path d="M-25-24a25 24 0 0 1 50 0Z" fill="var(--color-kerala-yellow)" />
    <text y="-13" textAnchor="middle" fontSize="10" fontWeight="800" fill="#14171c">KANNUR</text><text y="1" textAnchor="middle" fontSize="11" fontWeight="800" fill="#14171c">0 km</text>
  </g>
);

/** A temple elephant in its gold nettipattam, carrying a silk parasol for the pooram. */
export const Elephant = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M6-104V-150" stroke="#8b5a36" strokeWidth="3" /><path d="M-30-134C-26-160 38-160 42-134Z" fill="var(--color-kerala-red)" />
    <path d="M-30-134q6 9 12 0 6 9 12 0 6 9 12 0 6 9 12 0 6 9 12 0 6 9 12 0" fill="var(--color-kerala-yellow)" />
    <circle cx="6" cy="-116" r="6" fill="#8b5a36" /><path d="M-4-90C-4-106 0-111 6-111S16-106 16-90Z" fill="#fff" />
    <path d="M-62 6V-54C-62-82-40-94-8-94 24-94 44-84 48-60L46 6H26V-26H-18L-20 6H-42L-44-30-46 6Z" fill="#3d4148" />
    <path d="M-62-62C-72-50-70-34-66-22" stroke="#3d4148" strokeWidth="4" fill="none" />
    <path d="M38-92C62-100 84-88 86-66 88-40 92-22 90-4 89 4 80 4 80-3 80-22 74-34 68-40 52-38 38-50 36-66Z" fill="#474c54" />
    <path d="M34-86C20-84 16-60 26-44 40-44 50-62 48-82Z" fill="#33373d" /><path d="M66-42C74-34 86-32 96-38 88-24 70-24 62-38Z" fill="#fff" />
    <path d="M56-94C70-96 82-88 85-70 88-52 88-40 86-30 78-44 66-60 56-94Z" fill="var(--color-kerala-yellow)" />
    <path d="M64-86 80-50M72-88 85-58" stroke="#c67900" strokeWidth="2.500" strokeDasharray="3 3" />
    <path d="M-40-91C-20-97 10-97 30-90L28-62C8-56-20-56-40-62Z" fill="var(--color-kerala-red)" /><path d="M-40-64C-20-57 8-57 28-64" stroke="var(--color-kerala-yellow)" strokeWidth="5" strokeDasharray="5 2" fill="none" />
  </g>
);

/** A chundan vallam, the snake boat of the vallam kali races, with its crew rowing to the song. */
const SnakeBoat = (p: Spot & { shirt?: string; delay?: string }) => (
  <g transform={at(p)}>
    <g className="glide" style={{ animationDelay: p.delay }}>
      {Array.from({ length: 17 }, (_, i) => {
        const x = -176 + i * 21;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d="M-5-4C-6-18 0-25 7-25L10-4Z" fill={p.shirt ?? "#fff"} /><circle cx="8" cy="-31" r="5.500" fill="#6b4226" />
            <path d="M3-30a6 6 0 0 1 11-3z" fill="#14171c" />
            <path className="oar" d="M6-20 17-10 9 17 5 18 12-9Z" fill="#c98f45" />
          </g>
        );
      })}
      {[-226, -212].map((x) => <g key={x} transform={`translate(${x} -26)`}><path d="M-5 14-4-14H5L6 14Z" fill={p.shirt ?? "#fff"} /><circle cx="1" cy="-20" r="5.500" fill="#6b4226" /><path d="M4-10-14 34" stroke="#c98f45" strokeWidth="3" /></g>)}
      <path d="M22-4V-62" stroke="#8b5a36" strokeWidth="2.500" /><path d="M-2-52C2-74 42-74 46-52Z" fill="var(--color-kerala-red)" /><path d="M-2-52q6 7 12 0 6 7 12 0 6 7 12 0 6 7 12 0" fill="var(--color-kerala-yellow)" />
      <path d="M-290-76C-276-60-262-30-236-14-214-6-190-6-160-6H190C222-6 250-12 282-26 258-2 226 10 190 10H-176C-226 10-262-6-290-76Z" fill="#20160f" />
      <path d="M-284-70C-270-48-256-22-232-9-212-1-190-1-160-1H190C220-1 246-6 270-17" stroke="var(--color-kerala-yellow)" strokeWidth="3" fill="none" />
      <path d="M-290-76C-296-84-286-92-280-84-276-76-280-70-284-68Z" fill="var(--color-kerala-yellow)" />
    </g>
  </g>
);

/** The terminal at Kannur, with its tower and a tail waiting behind it. */
const Terminal = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M206 12V-84H226V12Z" fill="#dfe5ea" /><path d="M194-84H238L230-108H202Z" fill="#20303c" /><path d="M198-108H234V-114H198Z" fill="var(--color-kerala-red)" /><path d="M216-114V-134" stroke="#dfe5ea" strokeWidth="3" />
    <path d="M118-40 150-112H172L164-40Z" fill="#fff" /><path d="M139-88 150-112H172L169-88Z" fill="var(--color-kerala-yellow)" />
    <path d="M-190 14V-44H180V14Z" fill="#eef2f5" /><path d="M-212-40C-140-86 130-92 202-48L198-40C120-70-130-66-206-32Z" fill="#b8431f" />
    <path d="M-180-26H170V6H-180Z" fill="#7cc4dd" /><path d="M-140-26V6M-100-26V6M-60-26V6M-20-26V6M20-26V6M60-26V6M100-26V6M140-26V6" stroke="#eef2f5" strokeWidth="4" />
    <path d="M-124-62H112V-42H-124Z" fill="var(--color-kerala-blue)" /><text x="-6" y="-47" textAnchor="middle" fontSize="14" fontWeight="800" fill="#fff">KANNUR AIRPORT</text>
  </g>
);

/** Toronto's skyline, with the CN Tower and the stadium dome. */
const Skyline = (p: Spot) => (
  <g transform={at(p)}>
    <g fill="#8fb0c6"><path d="M-250 30V-46H-214V-70H-184V-40H-150V-92H-112V30ZM70 30V-104H104V-84H136V-124H168V-60H206V-90H240V30Z" /></g>
    <g fill="#48708c"><path d="M-206 30V-30H-168V-54H-132V30ZM36 30V-66H66V-90L82-104 98-90V30ZM112 30V-52H156V30ZM170 30V-36H214V30Z" /></g>
    <path d="M-120 30V-4C-112-40-24-40-16-4V30Z" fill="#fff" /><path d="M-120-2C-112-40-24-40-16-2M-92-24-90 0M-44-24-46 0M-68-31V0" stroke="#b9cfdd" strokeWidth="3" fill="none" />
    <path d="M0 30 7-104H13L20 30Z" fill="#2f4d62" /><path d="M-8-112C-8-120 28-120 28-112L22-102H-2Z" fill="#2f4d62" /><path d="M-6-114H26V-110H-6Z" fill="var(--color-canada-red)" /><path d="M5-119H15V-136H5ZM8.500-136 10-178 11.500-136Z" fill="#2f4d62" />
    <path d="M44-56h12M44-44h12M44-32h12M120-42h28M120-30h28M178-26h28M-198-20h22M-160-42h20M-160-30h20" stroke="#ffe9a8" strokeWidth="4" strokeDasharray="5 4" />
  </g>
);

const Pine = (p: Spot & { snow?: boolean; paint?: string }) => (
  <g transform={at(p)}>
    <path d="M-4 6V-12H4V6Z" fill="#5b3620" /><path d="M-26-8 0-46 26-8ZM-21-32 0-66 21-32ZM-15-54 0-84 15-54Z" fill={p.paint ?? "#1f5a45"} />
    {p.snow && <path d="M-15-24 0-46 15-24 6-28 0-22-7-28ZM-12-46 0-66 12-46 4-50 0-45-5-50ZM-9-66 0-84 9-66 3-69-3-66Z" fill="#fff" />}
  </g>
);

const LEAF = "m-90 2030 45-863a95 95 0 0 0-111-98l-859 151 116-320a65 65 0 0 0-20-73l-941-762 212-99a65 65 0 0 0 34-79l-186-572 542 115a65 65 0 0 0 73-38l105-247 423 454a65 65 0 0 0 111-57l-204-1052 327 189a65 65 0 0 0 91-27l332-652 332 652a65 65 0 0 0 91 27l327-189-204 1052a65 65 0 0 0 111 57l423-454 105 247a65 65 0 0 0 73 38l542-115-186 572a65 65 0 0 0 34 79l212 99-941 762a65 65 0 0 0-20 73l116 320-859-151a95 95 0 0 0-111 98l45 863z";
/** One maple leaf, `s` units tall. */
const MapleLeaf = ({ x = 0, y = 0, s = 20, turn = 0, fill = "var(--color-canada-red)" }: { x?: number; y?: number; s?: number; turn?: number; fill?: string }) => (
  <path d={LEAF} transform={`translate(${x} ${y}) rotate(${turn}) scale(${s / 4060})`} fill={fill} />
);

/** A sugar maple in October. */
const Maple = (p: Spot & { paint?: string }) => (
  <g transform={at(p)}>
    <path d="M-5 6-3-36-16-52-12-55-2-44V-60H4V-42L15-54 19-50 5-34 7 6Z" fill="#4a2f20" />
    <g fill={p.paint ?? "var(--color-canada-red)"}><circle cx="-18" cy="-62" r="20" /><circle cx="18" cy="-60" r="21" /><circle cx="0" cy="-82" r="24" /><circle cx="-3" cy="-60" r="18" /></g>
    <g fill="#fff" fillOpacity=".25"><circle cx="-6" cy="-90" r="8" /><circle cx="-24" cy="-68" r="6" /><circle cx="14" cy="-68" r="6" /></g>
  </g>
);

const Moose = (p: Spot) => (
  <g transform={at(p)} fill="#3a2419">
    <path d="M-46 6-44-30C-54-40-52-60-36-62L14-68C24-70 34-76 40-84L52-88C62-88 74-74 78-64 80-56 72-52 66-54L52-60C46-48 38-38 30-34L30 6H22L18-28H-20L-26-20-28 6H-36L-38-18-39 6Z" />
    <path d="M58-52C60-44 58-38 55-34 52-40 52-46 54-54Z" />
    <path d="M46-84C34-88 26-98 24-114 30-110 32-108 34-104 34-112 36-118 40-122 41-114 42-110 44-106 47-112 50-116 54-118 54-108 54-96 50-86ZM54-86C62-90 72-98 76-112 78-104 76-100 76-98 82-102 86-104 90-104 86-92 74-82 58-82Z" fill="#a87845" />
  </g>
);

const Barn = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-52 10V-34L-34-60 0-72 34-60 52-34V10Z" fill="var(--color-canada-red)" /><path d="M-56-32-36-63 0-76 36-63 56-32" stroke="#fff" strokeWidth="5" fill="none" />
    <path d="M-18 10V-24H18V10ZM-18-24 18 10M18-24-18 10M-8-50H8V-38H-8Z" stroke="#fff" strokeWidth="3" fill="none" />
    <path d="M62 10V-70a14 14 0 0 1 28 0V10Z" fill="#c4ccd3" /><path d="M62-46H90M62-20H90" stroke="#8d969f" strokeWidth="3" />
  </g>
);

const Canoe = (p: Spot) => (
  <g transform={at(p)}><g className="bob">
    <path d="M-10-8C-12-28-4-36 4-36S16-28 16-8Z" fill="var(--color-kerala-yellow)" /><circle cx="4" cy="-44" r="8" fill="#6b4226" /><path d="M-5-46a9 9 0 0 1 18 0z" fill="#14171c" />
    <path d="M14-28 30-14M34-36 24 18" stroke="#c98f45" strokeWidth="4" strokeLinecap="round" />
    <path d="M-76-26C-66-2-44 8-20 8H28C52 8 74-2 84-26 66-12 50-10 28-10H-20C-42-10-58-12-76-26Z" fill="var(--color-canada-red)" /><path d="M-64-14C-48-4-36-3-20-3H28C46-3 58-5 72-14" stroke="#fff" strokeWidth="3" fill="none" />
  </g></g>
);

/** Canada geese heading south in a V. */
const Geese = (p: Spot) => (
  <g transform={at(p)} fill="none" stroke="#2f4d62" strokeWidth="4" strokeLinecap="round">
    {[[0, 0], [-26, -12], [-52, -24], [-26, 14], [-52, 28], [-78, 42]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 9} ${y - 5}q6-1 9 5 3-6 9-5`} />)}
  </g>
);

/** A log cabin under snow, lights on. */
const Cabin = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M30-60V-88H46V-50Z" fill="#8c391d" /><path d="M27-92H49V-84H27Z" fill="#fff" />
    <path d="M-56 10V-30H56V10Z" fill="#7a4a2b" /><path d="M-56-20H56M-56-9H56M-56 2H56" stroke="#5b3620" strokeWidth="2.500" />
    <path d="M-72-28 0-78 72-28 62-22 0-62-62-22Z" fill="#fff" /><path d="M-56-28 0-65 56-28Z" fill="#8b5a36" />
    <path d="M-42-18h24v18h-24zM20-18h24v18H20z" fill="#ffd45e" /><path d="M-30-18V0M32-18V0M-42-9h24M20-9h24" stroke="#5b3620" strokeWidth="2.500" /><path d="M-9 10V-16H9V10Z" fill="var(--color-canada-red)" />
  </g>
);

const Snowman = (p: Spot) => (
  <g transform={at(p)}>
    <path d="M-12-32-32-46M12-32 32-48" stroke="#5b3620" strokeWidth="3" /><circle cy="-6" r="18" fill="#fff" /><circle cy="-32" r="13" fill="#fff" /><circle cy="-52" r="10" fill="#fff" />
    <path d="M-11-44H11V-38H-11ZM4-40H11L13-20H6Z" fill="var(--color-canada-red)" /><path d="M-11-58a11 11 0 0 1 22 0z" fill="var(--color-canada-red)" /><circle cy="-70" r="4" fill="#fff" />
    <circle cx="-4" cy="-54" r="1.600" fill="#14171c" /><circle cx="4" cy="-54" r="1.600" fill="#14171c" /><path d="M0-52 13-49 0-48Z" fill="#ff8a1f" />
  </g>
);

const FRONT: Record<Land, string> = {
  beach: "M0 62C160 50 330 52 520 60 700 68 860 72 1010 66 1180 58 1300 46 1440 52V176H0Z",
  fort: "M0 104C200 60 380 40 600 62 820 84 980 118 1160 106 1290 97 1370 76 1440 66V176H0Z",
  theyyam: "M0 70C140 88 300 112 480 104 700 94 860 62 1060 58 1220 56 1340 78 1440 96V176H0Z",
  vallamkali: "M0 128C120 122 240 134 360 128S600 122 720 128 960 134 1080 128 1320 122 1440 128V176H0Z",
  airport: "M0 96C300 96 520 84 760 72 960 62 1200 62 1440 70V176H0Z",
  toronto: "M0 70C200 58 420 92 660 88 900 84 1160 62 1440 82V176H0Z",
  lake: "M0 84C120 78 240 90 360 84S600 78 720 84 960 90 1080 84 1320 78 1440 84V176H0Z",
  maple: "M0 100C160 108 340 92 520 82 720 72 900 74 1080 90 1230 104 1350 104 1440 88V176H0Z",
  winter: "M0 84C200 104 380 110 580 98 780 84 960 62 1140 70 1280 78 1370 96 1440 102V176H0Z",
};
const BACK: Record<Land, string> = {
  beach: "M0 30H1440V146H0Z",
  fort: "M0 60C220 20 420 22 660 36 900 62 1180 78 1440 26V146H0Z",
  theyyam: "M0 34C260 26 420 74 700 66 960 58 1180 14 1440 50V146H0Z",
  vallamkali: "M0 28C200 14 460 20 700 30 940 40 1200 20 1440 18V146H0Z",
  airport: "M0 70C260 60 500 60 720 48 960 36 1200 40 1440 46V146H0Z",
  toronto: "M0 46C300 34 700 60 960 50 1180 42 1300 50 1440 44V146H0Z",
  lake: "M0 30C160 6 330 16 480 30 640 44 760 26 900 14 1080 0 1260 30 1440 16V146H0Z",
  maple: "M0 60C240 70 440 40 700 36 960 32 1200 72 1440 48V146H0Z",
  winter: "M0 50C160 66 300 30 460 40 640 50 740 66 900 44 1060 22 1240 40 1440 66V146H0Z",
};

/** What stands on the range behind, in its own colour or as a silhouette of the range. */
const BEHIND: Record<Land, ReactNode> = {
  beach: (
    <>
      <path d="M560 42h330M600 54h250M520 66h210M760 66h160M640 78h200" stroke="var(--color-kerala-yellow)" strokeWidth="4" strokeLinecap="round" />
      <FishingBoat x={1140} y={46} s={0.72} />
    </>
  ),
  fort: <><Palm x={300} y={36} s={0.9} /><Fort x={500} y={30} /><Lighthouse x={735} y={42} /><Palm x={790} y={48} s={0.8} flip={-1} /><Palm x={1330} y={48} /></>,
  theyyam: <><Palm x={600} y={68} s={0.95} /><Palm x={1330} y={34} s={0.9} flip={-1} /></>,
  vallamkali: (
    <>
      {[60, 130, 190, 300, 400, 470, 560, 760, 840, 1130, 1190, 1290, 1370].map((x, i) => <Palm key={x} x={x} y={28} s={0.7 + (i % 3) * 0.18} flip={i % 2 ? -1 : 1} />)}
      <House x={665} y={16} s={0.8} />
      <path d="M0 54C180 46 360 60 540 54S900 46 1080 54 1300 60 1440 54V150H0Z" fill="var(--color-kerala-cyan)" />
      <path d="M40 74h90M820 72h110M1180 82h120M640 122h140M200 118h90M960 112h90" stroke="#fff" strokeOpacity=".55" strokeWidth="4" strokeLinecap="round" />
      <Houseboat x={1090} y={74} s={0.6} />
      <SnakeBoat x={830} y={82} s={0.6} shirt="var(--color-kerala-yellow)" delay="-2.4s" />
    </>
  ),
  airport: <g fill="var(--color-kerala-green)"><Palm x={80} y={62} s={1.1} /><Palm x={150} y={64} s={0.8} flip={-1} /><Palm x={450} y={60} s={0.9} /><Palm x={1390} y={48} s={1.1} /></g>,
  toronto: <Skyline x={860} y={42} />,
  lake: (
    <>
      {[40, 110, 170, 240, 330, 720, 1010, 1070, 1140, 1210, 1290, 1370].map((x, i) => <Pine key={x} x={x} y={[26, 18, 16, 16, 20, 34, 12, 8, 14, 20, 24, 20][i]} s={0.65 + (i % 3) * 0.2} />)}
      <path d="M0 50H1440V146H0Z" fill="var(--color-kerala-cyan)" /><path d="M150 64h120M640 62h90M980 60h140M1240 72h100" stroke="#fff" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  maple: <><Maple x={560} y={44} s={0.8} paint="#e8681c" /><Maple x={640} y={42} s={1.05} /><Barn x={960} y={36} s={0.9} /><Maple x={1130} y={56} s={1.1} paint="var(--color-kerala-yellow)" /><Maple x={1220} y={66} s={0.9} /><Maple x={1350} y={62} s={1.1} paint="#e8681c" /></>,
  winter: <><Pine x={60} y={58} snow /><Pine x={150} y={60} s={0.8} snow /><Pine x={400} y={42} s={0.9} snow /><Pine x={720} y={62} s={1.1} snow /><Pine x={790} y={60} s={0.8} snow /><Pine x={1300} y={50} snow /></>,
};
const AHEAD: Partial<Record<Land, ReactNode>> = {
  beach: <><g fill="var(--ground)"><Palm x={945} y={74} s={1.6} /></g><Milestone x={1030} y={68} /></>,
  theyyam: <><Theyyam x={770} y={82} s={1.45} /><Elephant x={960} y={64} s={0.95} flip={-1} /><Elephant x={1170} y={60} s={0.95} flip={-1} /></>,
  vallamkali: <SnakeBoat x={655} y={116} s={0.9} />,
  // Phones see the middle of the scene; on wider screens the terminal moves clear of the road.
  airport: <><g className="md:translate-x-[230px]"><Terminal x={880} y={58} /></g><Bus x={300} y={86} s={0.9} /></>,
  toronto: <><Pine x={180} y={72} s={1.1} snow /><Pine x={250} y={76} s={0.8} snow /><Pine x={1180} y={76} s={1.1} snow /><Pine x={1250} y={74} s={0.8} snow /></>,
  lake: <><Canoe x={870} y={80} /><Geese x={960} y={-78} /></>,
  maple: <><Moose x={790} y={76} s={1.05} />{[[610, 8, 30], [700, -30, 80], [1050, -20, 140], [1190, 20, 20]].map(([x, y, turn]) => <MapleLeaf key={x} x={x} y={y} turn={turn} s={24} />)}</>,
  winter: <><Cabin x={590} y={90} /><Snowman x={480} y={92} /></>,
};

export default function Landscape({ land }: { land: Land }) {
  return (
    <svg aria-hidden viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" className="pointer-events-none absolute bottom-[calc(100%-1px)] left-0 h-[max(6rem,11.12vw)] w-full overflow-visible">
      <g fill="var(--hill)"><path d={BACK[land]} />{BEHIND[land]}</g>
      <path fill="var(--ground)" d={FRONT[land]} />
      {AHEAD[land]}
    </svg>
  );
}
