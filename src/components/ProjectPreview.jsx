import {
  BookOpen,
  CalendarDays,
  CreditCard,
  Heart,
  LayoutDashboard,
  Mail,
  MessageSquare,
  Mic,
  PawPrint,
  Search,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Volume2,
} from "lucide-react";

/* Small shared pieces for the in-card application mockups. */

const macDots = ["#F2C4CE", "#F5DEB8", "#C9E3C9"];

function Window({ title, bar, text, children }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-[16px] border border-white/90 bg-white/85 shadow-[0_16px_36px_rgba(100,80,140,0.16)] backdrop-blur-md">
      <div
        className="flex shrink-0 items-center gap-1 border-b border-black/[0.04] px-2.5 py-1.5"
        style={{ background: bar }}
      >
        {macDots.map((color) => (
          <span key={color} className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
        ))}
        <span
          className="ml-1.5 truncate text-[8px] font-semibold tracking-wide"
          style={{ color: text }}
        >
          {title}
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function Art({ kind }) {
  const common = { viewBox: "0 0 100 70", className: "h-full w-full", preserveAspectRatio: "xMidYMid meet" };

  if (kind === "vase")
    return (
      <svg {...common}>
        <path d="M42 22 C38 34 40 52 50 60 C60 52 62 34 58 22 Z" fill="#E8A9C5" />
        <ellipse cx="50" cy="22" rx="9" ry="2.6" fill="#F3C9DB" />
        <path d="M50 22V8M50 16 42 10M50 14 59 7" stroke="#8FB49A" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="42" cy="10" r="3" fill="#F0B9D2" />
        <circle cx="59" cy="7" r="3.2" fill="#F6CEDF" />
      </svg>
    );
  if (kind === "crochet")
    return (
      <svg {...common}>
        <circle cx="47" cy="38" r="19" fill="#F2D8C2" />
        <path d="M30 30 Q47 39 64 30M28 40 Q47 49 66 40M32 50 Q47 57 62 50" stroke="#DFBB9C" strokeWidth="1.5" fill="none" />
        <path d="M68 24 80 14 Q85 11 83 17" stroke="#C79C7B" strokeWidth="2" fill="none" strokeLinecap="round" />
      </svg>
    );
  if (kind === "painting")
    return (
      <svg {...common}>
        <rect x="25" y="9" width="50" height="52" rx="3" fill="#FFF9F4" stroke="#E8D6C8" strokeWidth="2" />
        <rect x="29" y="13" width="42" height="44" rx="1" fill="#FBE7EA" />
        <circle cx="58" cy="25" r="6" fill="#F6D3A8" />
        <path d="M29 47 Q40 33 50 45 Q60 35 71 47 V57 H29 Z" fill="#D9C5E8" />
        <path d="M29 51 Q42 43 55 51 Q62 47 71 51 V57 H29 Z" fill="#B7D5C6" />
      </svg>
    );
  if (kind === "jewellery")
    return (
      <svg {...common}>
        <path d="M34 16 Q34 34 50 38 Q66 34 66 16" stroke="#D9B98C" strokeWidth="1.6" fill="none" />
        <circle cx="34" cy="16" r="2" fill="#E8CC9E" />
        <circle cx="66" cy="16" r="2" fill="#E8CC9E" />
        <circle cx="50" cy="41" r="4" fill="#F3E7EF" stroke="#D9B98C" strokeWidth="1" />
        <circle cx="50" cy="53" r="5" fill="#F7EDF4" stroke="#D9B98C" strokeWidth="1" />
      </svg>
    );
  if (kind === "bag")
    return (
      <svg {...common}>
        <path d="M36 28 Q36 16 50 16 Q64 16 64 28" stroke="#C3AEEC" strokeWidth="3" fill="none" />
        <path d="M31 27 h38 l-4 34 h-30 Z" fill="#CDBDF0" />
        <path d="M31 27 h38 l-1 8 h-36 Z" fill="#BCA8EA" />
      </svg>
    );
  if (kind === "headphones")
    return (
      <svg {...common}>
        <path d="M30 44 a20 20 0 0 1 40 0" stroke="#B9A5F5" strokeWidth="5" fill="none" />
        <rect x="26" y="41" width="11" height="18" rx="5" fill="#A995E8" />
        <rect x="63" y="41" width="11" height="18" rx="5" fill="#A995E8" />
      </svg>
    );
  if (kind === "mug")
    return (
      <svg {...common}>
        <rect x="33" y="27" width="28" height="29" rx="4" fill="#D8C8F4" />
        <path d="M61 34 q11 0 11 8 q0 8 -11 8" stroke="#C3AEEC" strokeWidth="3" fill="none" />
        <ellipse cx="47" cy="28" rx="13" ry="3" fill="#EDE4FA" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M40 42 h20 l-3 19 h-14 Z" fill="#E5D8F7" />
      <path d="M50 42 V22 M50 32 q-12 -10 -16 -2 M50 30 q12 -10 16 -2" stroke="#9BBBA6" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function ProductTile({ kind, name, price, bg, priceColor }) {
  return (
    <div className="rounded-md bg-white/85 p-1 shadow-[0_3px_10px_rgba(120,90,140,0.10)]">
      <div className="h-9 overflow-hidden rounded-[5px]" style={{ background: bg }}>
        <Art kind={kind} />
      </div>
      <p className="mt-1 truncate text-[7px] font-semibold text-[#6E5565]">{name}</p>
      <div className="flex items-center justify-between">
        <span className="text-[7px] font-bold" style={{ color: priceColor }}>{price}</span>
        <Heart size={7} className="text-[#D9A9C1]" />
      </div>
    </div>
  );
}

function CraftellePreview() {
  return (
    <div className="h-full w-full" style={{ background: "linear-gradient(135deg,#FFF3F8,#F9E3EE)" }}>
      <Window
        title="Craftelle — handmade marketplace"
        bar="#FDF4F8"
        text="#B97A9C"
      >
        <div className="flex h-full flex-col gap-1.5 bg-[#FFF8FB] px-2 py-1.5">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="font-display text-[10px] font-semibold italic text-[#B97A9C]">Craftelle</span>
            <div className="ml-auto flex min-w-0 flex-1 items-center gap-1 rounded-full bg-white/90 px-1.5 py-0.5 shadow-sm">
              <Search size={7} className="shrink-0 text-[#C9AABC]" />
              <span className="truncate text-[6px] text-[#BC9FAE]">Search handmade…</span>
            </div>
            <span className="relative flex shrink-0 rounded-full bg-[#FBE3EE] p-1 text-[#B97A9C]">
              <ShoppingBag size={8} />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#E9A7C5] text-center text-[5px] font-bold leading-2 text-white">2</span>
            </span>
          </div>

          <div className="relative shrink-0 overflow-hidden rounded-lg px-2 py-1.5" style={{ background: "linear-gradient(100deg,#FBEAF2,#FFF1E6)" }}>
            <p className="font-display text-[10px] leading-tight text-[#8E5674]">Handmade finds, made with heart</p>
            <p className="text-[6px] text-[#B89AAA]">Unique creations from independent artists</p>
            <Sparkles size={16} className="absolute right-2 top-1.5 text-[#F0C2D8]" />
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-4 gap-1.5">
            <ProductTile kind="vase" name="Ceramic vase" price="₹850" bg="#FBEFF5" priceColor="#B97A9C" />
            <ProductTile kind="crochet" name="Crochet bag" price="₹650" bg="#FCF4EC" priceColor="#B97A9C" />
            <ProductTile kind="painting" name="Watercolour" price="₹720" bg="#F6F1FB" priceColor="#B97A9C" />
            <ProductTile kind="jewellery" name="Pearl studs" price="₹420" bg="#FFF6E9" priceColor="#B97A9C" />
          </div>
        </div>
      </Window>
    </div>
  );
}

function PatThePetPreview() {
  const nav = [
    { icon: LayoutDashboard, label: "Home" },
    { icon: PawPrint, label: "Pets" },
    { icon: CalendarDays, label: "Appts" },
    { icon: Stethoscope, label: "Vets" },
    { icon: CreditCard, label: "Pay" },
    { icon: MessageSquare, label: "Msgs" },
  ];

  return (
    <div className="h-full w-full" style={{ background: "linear-gradient(135deg,#EEF7FF,#E3EFFB)" }}>
      <Window title="PatThePet Clinic — Desktop" bar="#F4F9FE" text="#5E86AE">
        <div className="flex h-full bg-[#FBFDFF]">
          <div className="flex w-[25%] shrink-0 flex-col gap-0.5 border-r border-[#E8F0F8] bg-[#F1F7FD] px-1 py-1.5">
            <div className="mb-0.5 flex items-center gap-1 px-0.5">
              <PawPrint size={9} className="text-[#7AA9D8]" />
              <span className="truncate font-display text-[7px] font-semibold text-[#486F93]">Clinic</span>
            </div>
            {nav.map(({ icon: Icon, label }, i) => (
              <div
                key={label}
                className={`flex items-center gap-1 rounded px-1 py-0.5 ${i === 0 ? "bg-white shadow-sm" : ""}`}
                style={i === 0 ? { color: "#4E7CAC" } : { color: "#93ABC0" }}
              >
                <Icon size={7} className="shrink-0" />
                <span className="truncate text-[6px] font-semibold">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-1 px-2 py-1.5">
            <div className="flex shrink-0 items-center gap-1">
              <span className="font-display text-[10px] font-semibold text-[#486F93]">Pet Records</span>
              <span className="ml-auto rounded-full bg-[#EAF3FC] px-1.5 py-0.5 text-[6px] font-semibold text-[#6E9BC5]">12 pets</span>
              <span className="rounded-full bg-[#F3EDFB] px-1.5 py-0.5 text-[6px] font-semibold text-[#8B79C4]">4 appts</span>
            </div>

            <div className="grid shrink-0 grid-cols-2 gap-1">
              <div className="rounded-md border border-[#E6EFF8] bg-white p-1 shadow-sm">
                <div className="flex items-center gap-1">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FBEFDB] text-[#D4A86A]"><PawPrint size={8} /></span>
                  <div className="min-w-0">
                    <p className="truncate text-[7px] font-bold text-[#486F93]">Bruno</p>
                    <p className="truncate text-[5px] text-[#9AB0C3]">Golden Retriever</p>
                  </div>
                </div>
                <span className="mt-0.5 inline-block rounded-full bg-[#EDF6EE] px-1 text-[5px] font-semibold text-[#74A989]">Healthy</span>
              </div>
              <div className="rounded-md border border-[#E6EFF8] bg-white p-1 shadow-sm">
                <div className="flex items-center gap-1">
                  <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#EDF1FB] text-[#8AA3C8]"><PawPrint size={8} /></span>
                  <div className="min-w-0">
                    <p className="truncate text-[7px] font-bold text-[#486F93]">Misty</p>
                    <p className="truncate text-[5px] text-[#9AB0C3]">Persian Cat</p>
                  </div>
                </div>
                <span className="mt-0.5 inline-block rounded-full bg-[#FFF6E8] px-1 text-[5px] font-semibold text-[#D4A86A]">Checkup</span>
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden rounded-md border border-[#E6EFF8] bg-white px-1.5 py-1 shadow-sm">
              <p className="flex items-center gap-1 text-[7px] font-bold text-[#486F93]">
                <CalendarDays size={7} /> Upcoming appointments
              </p>
              {[
                ["Bruno", "Vaccination", "Dr. Mehta", "Today"],
                ["Misty", "Checkup", "Dr. Rao", "Tomorrow"],
              ].map(([pet, reason, doctor, when]) => (
                <div key={pet} className="mt-0.5 flex items-center gap-1 border-t border-[#F0F5FA] pt-0.5 text-[5px]">
                  <span className="w-[20%] truncate font-semibold text-[#6E8AA3]">{pet}</span>
                  <span className="w-[32%] truncate text-[#9AB0C3]">{reason}</span>
                  <span className="w-[28%] truncate text-[#9AB0C3]">{doctor}</span>
                  <span className="ml-auto truncate font-semibold text-[#7BA7D0]">{when}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Window>
    </div>
  );
}

function ShopEasePreview() {
  return (
    <div className="h-full w-full" style={{ background: "linear-gradient(135deg,#F1ECFF,#E6DEFA)" }}>
      <Window title="ShopEase — Online store" bar="#F5F1FF" text="#7E6BB4">
        <div className="flex h-full flex-col gap-1.5 bg-[#FAF8FF] px-2 py-1.5">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="font-display text-[10px] font-semibold text-[#7E6BB4]">ShopEase</span>
            <div className="flex min-w-0 flex-1 items-center gap-1 rounded-full bg-white px-1.5 py-0.5 shadow-sm">
              <Search size={7} className="text-[#A99BD0]" />
              <span className="truncate text-[6px] text-[#A99BD0]">Search products…</span>
            </div>
            <span className="flex shrink-0 items-center gap-0.5 rounded-full bg-[#EFE9FC] px-1.5 py-0.5 text-[6px] font-semibold text-[#7E6BB4]">
              <ShieldCheck size={7} /> Secure
            </span>
          </div>

          <div className="flex shrink-0 items-center justify-between rounded-lg px-2 py-1.5" style={{ background: "linear-gradient(100deg,#EDE6FF,#F8F1FF)" }}>
            <div>
              <p className="font-display text-[10px] leading-tight text-[#6B549E]">Shop simple. Shop smart.</p>
              <p className="text-[6px] text-[#A292C9]">Browse · Cart · Secure login</p>
            </div>
            <ShoppingBag size={16} className="text-[#C3B2EC]" />
          </div>

          <div className="grid min-h-0 flex-1 grid-cols-4 gap-1.5">
            <ProductTile kind="bag" name="Tote bag" price="₹599" bg="#F1ECFF" priceColor="#7E6BB4" />
            <ProductTile kind="headphones" name="Headphones" price="₹1.2k" bg="#EAF3FF" priceColor="#7E6BB4" />
            <ProductTile kind="mug" name="Ceramic mug" price="₹349" bg="#F7F0FF" priceColor="#7E6BB4" />
            <ProductTile kind="plant" name="Desk plant" price="₹450" bg="#EDF7F1" priceColor="#7E6BB4" />
          </div>
        </div>
      </Window>
    </div>
  );
}

function PawCarePreview() {
  const days = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21];
  return (
    <div className="h-full w-full" style={{ background: "linear-gradient(135deg,#F0FAF4,#E1F1E8)" }}>
      <Window title="PawCare — Vet appointments" bar="#F3FAF6" text="#5F9479">
        <div className="flex h-full gap-1.5 bg-[#FAFDFB] px-2 py-1.5">
          <div className="flex w-[38%] shrink-0 flex-col rounded-md border border-[#DDEEE4] bg-white p-1">
            <p className="flex items-center gap-1 text-[7px] font-bold text-[#5F9479]"><CalendarDays size={7} /> April 2026</p>
            <div className="mt-0.5 grid grid-cols-7 gap-[2px]">
              {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
                <span key={`h${i}`} className="text-center text-[5px] font-bold text-[#A6C5B4]">{d}</span>
              ))}
              {days.map((d) => (
                <span
                  key={d}
                  className={`flex h-2.5 items-center justify-center rounded-[2px] text-[5px] ${d === 12 ? "bg-[#B8DEC9] font-bold text-[#3F7358]" : "bg-[#F2F8F4] text-[#8FB3A0]"}`}
                >
                  {d}
                </span>
              ))}
            </div>
          </div>

          <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-md border border-[#DDEEE4] bg-white p-1">
            <p className="flex items-center gap-1 text-[7px] font-bold text-[#5F9479]"><PawPrint size={7} /> Appointments</p>
            <div className="mt-0.5 grid grid-cols-[1fr_1fr_auto] gap-1 border-b border-[#EAF3ED] pb-0.5 text-[5px] font-bold text-[#8FB3A0]">
              <span>Patient</span><span>Doctor</span><span>Time</span>
            </div>
            {[
              ["Coco", "Dr. Rao", "10:30"],
              ["Milo", "Dr. Khan", "11:45"],
              ["Luna", "Dr. Rao", "14:00"],
              ["Simba", "Dr. Mehta", "16:15"],
            ].map(([pet, doctor, time]) => (
              <div key={pet} className="grid grid-cols-[1fr_1fr_auto] gap-1 border-b border-[#F2F7F4] py-0.5 text-[5px] text-[#6F9380]">
                <span className="truncate font-semibold">{pet}</span>
                <span className="truncate">{doctor}</span>
                <span className="truncate text-[#7FAF94]">{time}</span>
              </div>
            ))}
            <span className="mt-auto w-fit rounded-full bg-[#EDF7F1] px-1.5 py-0.5 text-[5px] font-semibold text-[#5F9479]">+ New record</span>
          </div>
        </div>
      </Window>
    </div>
  );
}

function AssistantPreview() {
  const bars = [12, 20, 30, 16, 38, 26, 44, 22, 34, 18, 28, 14];
  return (
    <div className="h-full w-full" style={{ background: "linear-gradient(135deg,#FFF5EE,#FDEAD9)" }}>
      <Window title="A.I. Assistant — Voice control" bar="#FFF7F0" text="#C08C68">
        <div className="flex h-full flex-col items-center justify-center gap-1.5 bg-[#FFFAF6] px-2 py-1.5">
          <div className="flex shrink-0 items-center gap-1 rounded-full bg-[#FBEBDD] px-2 py-0.5 text-[7px] font-semibold text-[#B98260]">
            <Sparkles size={8} /> Assistant ready
          </div>

          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F8DCC4] text-[#C08C68] shadow-[0_0_0_6px_rgba(248,220,196,0.45)]">
            <Mic size={18} />
          </div>

          <div className="flex h-5 shrink-0 items-end gap-[3px]">
            {bars.map((height, i) => (
              <span
                key={i}
                className="w-[3px] rounded-full"
                style={{ height: `${height}%`, background: i % 2 ? "#EFC3A2" : "#DDA981" }}
              />
            ))}
          </div>

          <div className="flex shrink-0 flex-wrap justify-center gap-1">
            {[
              { icon: BookOpen, label: "Wikipedia search" },
              { icon: Mail, label: "Send email" },
              { icon: Volume2, label: "Speak reply" },
            ].map(({ icon: Icon, label }) => (
              <span key={label} className="flex items-center gap-0.5 rounded-full bg-white px-1.5 py-0.5 text-[6px] font-semibold text-[#A87C60] shadow-sm">
                <Icon size={7} /> {label}
              </span>
            ))}
          </div>

          <div className="flex min-h-0 items-center gap-1 rounded-lg bg-white/85 px-1.5 py-1 shadow-sm">
            <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#FBE9DA] text-[#C08C68]"><Sparkles size={8} /></span>
            <span className="truncate text-[6px] text-[#A98C78]">“Here’s what I found for you…”</span>
          </div>
        </div>
      </Window>
    </div>
  );
}

export default function ProjectPreview({ project }) {
  switch (project.name) {
    case "Craftelle":
      return <CraftellePreview />;
    case "PatThePet":
      return <PatThePetPreview />;
    case "ShopEase":
      return <ShopEasePreview />;
    case "PawCare":
      return <PawCarePreview />;
    case "A.I. Assistant":
      return <AssistantPreview />;
    default:
      return <div className="h-full w-full rounded-[16px]" style={{ background: project.accentSoft }} />;
  }
}
