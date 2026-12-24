import {
  CheckSquare,
  Heart,
  Languages,
  MessageCircle,
  Mic,
  Search,
  ShoppingBag,
  Sparkles,
  UserPlus,
  Video,
} from 'lucide-react';

/**
 * Original CSS/SVG Application Preview Illustrations.
 * Crisp at every screen resolution and avoids unrelated stock photos.
 */
export default function ProjectPreview({ type, name }) {
  if (type === 'connecthub') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#2B124C] via-[#4B187E] to-[#7C3AED] p-3.5 text-white select-none"
        aria-hidden="true"
      >
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#EDE0FF]/20 blur-2xl" />
        {/* App Header */}
        <div className="relative flex items-center justify-between gap-2 rounded-xl bg-white/12 px-2.5 py-1.5 backdrop-blur-md">
          <div className="flex items-center gap-1.5">
            <span className="h-5 w-5 rounded-lg bg-[#EDE0FF] text-[10px] font-extrabold text-[#4B187E] flex items-center justify-center">
              C
            </span>
            <span className="text-[11px] font-bold tracking-tight">ConnectHub</span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] text-white/85">
            <Search className="h-2.5 w-2.5" />
            <span>Search</span>
          </div>
        </div>

        {/* Feed Mock */}
        <div className="relative mt-2 grid grid-cols-12 gap-2 flex-1 min-h-0">
          {/* Post Card */}
          <div className="col-span-8 flex flex-col justify-between rounded-xl bg-white p-2.5 text-[#292333] shadow-lg">
            <div className="flex items-center gap-1.5">
              <span className="h-5 w-5 rounded-full bg-gradient-to-br from-[#61269B] to-[#C084FC]" />
              <div className="min-w-0">
                <div className="h-1.5 w-14 rounded-full bg-[#292333]/80" />
                <div className="mt-1 h-1 w-9 rounded-full bg-[#5F5670]/40" />
              </div>
            </div>
            <div className="my-2 h-14 w-full rounded-lg bg-gradient-to-tr from-[#EDE0FF] via-[#D8B4FE] to-[#A855F7]/70 flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-[#4B187E]/70" />
            </div>
            <div className="flex items-center gap-3 text-[9px] font-semibold text-[#61269B]">
              <span className="inline-flex items-center gap-0.5">
                <Heart className="h-3 w-3 fill-[#61269B]" /> Like
              </span>
              <span className="inline-flex items-center gap-0.5 text-[#5F5670]">
                <MessageCircle className="h-3 w-3" /> Comment
              </span>
            </div>
          </div>

          {/* Side Suggestions */}
          <div className="col-span-4 flex flex-col justify-between gap-1.5">
            <div className="rounded-xl bg-white/14 p-2 backdrop-blur-sm flex-1 flex flex-col justify-center gap-1.5">
              {[0, 1].map((i) => (
                <div key={i} className="flex items-center justify-between gap-1">
                  <span className="h-4 w-4 rounded-full bg-[#EDE0FF]/85 shrink-0" />
                  <span className="h-1.5 flex-1 rounded-full bg-white/55" />
                </div>
              ))}
              <div className="mt-1 flex items-center justify-center gap-1 rounded-lg bg-[#EDE0FF] py-1 text-[8px] font-bold text-[#4B187E]">
                <UserPlus className="h-2.5 w-2.5" /> Follow
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pashmi') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#FAF5FF] via-[#EDE0FF] to-[#DDD6FE] p-3.5 text-[#292333] select-none"
        aria-hidden="true"
      >
        <div className="absolute -bottom-8 -left-6 h-28 w-28 rounded-full bg-[#7E22CE]/15 blur-2xl" />
        {/* Store Header */}
        <div className="relative flex items-center justify-between rounded-xl bg-white/90 px-2.5 py-1.5 shadow-sm">
          <span className="font-display text-[11px] font-extrabold tracking-[0.14em] text-[#4B187E]">
            PASHMI
          </span>
          <div className="flex items-center gap-2 text-[9px] font-semibold text-[#5F5670]">
            <span>New</span>
            <span>Shop</span>
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#61269B] text-white">
              <ShoppingBag className="h-2.5 w-2.5" />
            </span>
          </div>
        </div>

        {/* Storefront Grid */}
        <div className="relative mt-2 grid grid-cols-3 gap-2 flex-1 min-h-0">
          {[
            { bg: 'from-[#61269B] to-[#9333EA]', tag: 'Featured' },
            { bg: 'from-[#C084FC] to-[#7E22CE]', tag: 'Trending' },
            { bg: 'from-[#4B187E] to-[#A855F7]', tag: 'Collection' },
          ].map((item) => (
            <div
              key={item.tag}
              className="flex flex-col rounded-xl bg-white p-1.5 shadow-sm"
            >
              <div
                className={`flex-1 rounded-lg bg-gradient-to-br ${item.bg} p-1 sm:p-1.5 flex items-end overflow-hidden`}
              >
                <span className="truncate rounded bg-white/90 px-1 sm:px-1.5 py-0.5 text-[7px] font-bold uppercase tracking-wide text-[#4B187E]">
                  {item.tag}
                </span>
              </div>
              <div className="mt-1.5 px-0.5">
                <div className="h-1.5 w-10/12 rounded-full bg-[#292333]/70" />
                <div className="mt-1 flex items-center justify-between">
                  <div className="h-1.5 w-1/2 rounded-full bg-[#61269B]/55" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EDE0FF]" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'task') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#171321] via-[#2B1D4A] to-[#4B187E] p-3.5 text-white select-none"
        aria-hidden="true"
      >
        <div className="relative flex items-center justify-between rounded-xl bg-white/10 px-2.5 py-1.5 backdrop-blur-sm">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold">
            <CheckSquare className="h-3.5 w-3.5 text-[#C084FC]" />
            Task Workspace
          </span>
          <span className="rounded-full bg-[#EDE0FF] px-2 py-0.5 text-[8px] font-bold text-[#4B187E]">
            + New
          </span>
        </div>

        <div className="relative mt-2 grid grid-cols-3 gap-2 flex-1 min-h-0">
          {[
            { title: 'To Do', dot: 'bg-amber-400', cards: 2 },
            { title: 'Active', dot: 'bg-sky-400', cards: 2 },
            { title: 'Done', dot: 'bg-emerald-400', cards: 2 },
          ].map((col) => (
            <div
              key={col.title}
              className="flex flex-col gap-1.5 rounded-xl bg-white/10 p-2 backdrop-blur-sm"
            >
              <div className="flex items-center gap-1 text-[8px] font-bold uppercase tracking-wider text-white/85">
                <span className={`h-1.5 w-1.5 rounded-full ${col.dot}`} />
                {col.title}
              </div>
              {Array.from({ length: col.cards }).map((_, idx) => (
                <div key={idx} className="rounded-lg bg-white p-1.5 shadow-sm">
                  <div className="h-1.5 w-11/12 rounded-full bg-[#292333]/75" />
                  <div className="mt-1 h-1 w-2/3 rounded-full bg-[#61269B]/40" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'teamsync') {
    return (
      <div
        className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1F1333] via-[#3B1D6A] to-[#61269B] p-3.5 text-white select-none"
        aria-hidden="true"
      >
        <div className="relative flex items-center justify-between text-[11px] font-bold">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            TeamSync Room
          </span>
          <span className="rounded-full bg-white/12 px-2 py-0.5 text-[8px] font-mono">
            WebRTC
          </span>
        </div>

        {/* Video Tiles */}
        <div className="relative my-2 grid grid-cols-2 gap-2 flex-1 min-h-0">
          {[
            { initials: 'PG', active: true },
            { initials: 'TS', active: false },
            { initials: 'DV', active: false },
            { initials: 'UI', active: false },
          ].map((tile) => (
            <div
              key={tile.initials}
              className={`flex items-center justify-center rounded-xl bg-white/10 backdrop-blur-sm ${
                tile.active ? 'ring-2 ring-[#C084FC]' : 'border border-white/10'
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#EDE0FF] to-[#A855F7] text-[10px] font-extrabold text-[#292333]">
                {tile.initials}
              </span>
            </div>
          ))}
        </div>

        {/* Control Bar */}
        <div className="relative mx-auto flex items-center gap-2 rounded-full bg-[#171321]/85 px-3 py-1.5 shadow-lg">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
            <Mic className="h-2.5 w-2.5" />
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#8B5CF6]">
            <Video className="h-2.5 w-2.5" />
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
            <MessageCircle className="h-2.5 w-2.5" />
          </span>
        </div>
      </div>
    );
  }

  // Swarajya Game preview
  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-gradient-to-br from-[#4B187E] via-[#6D28D9] to-[#A855F7] p-3.5 text-white select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_55%)]" />
      {/* Language Selector Pills */}
      <div className="relative flex w-full items-center justify-between">
        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#EDE0FF]">
          <Languages className="h-3.5 w-3.5" /> Multilingual
        </span>
        <div className="flex items-center gap-1">
          {['EN', 'हिंदी', 'ગુજ'].map((lang, i) => (
            <span
              key={lang}
              className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold ${
                i === 0
                  ? 'bg-white text-[#4B187E]'
                  : 'bg-white/18 text-white'
              }`}
            >
              {lang}
            </span>
          ))}
        </div>
      </div>

      {/* Game Centerpiece */}
      <div className="relative my-auto flex flex-col items-center text-center">
        <span className="rounded-2xl border border-white/25 bg-white/14 px-4 py-2 backdrop-blur-md shadow-lg">
          <span className="block font-display text-sm sm:text-base font-extrabold tracking-wide">
            {name}
          </span>
        </span>
        <div className="mt-2.5 flex items-center gap-1.5">
          <span className="rounded-full bg-[#EDE0FF] px-3 py-1 text-[9px] font-extrabold uppercase tracking-wider text-[#4B187E] shadow">
            Play Now
          </span>
        </div>
      </div>

      <div className="relative h-1.5 w-24 rounded-full bg-white/25 overflow-hidden">
        <div className="h-full w-2/3 rounded-full bg-[#EDE0FF]" />
      </div>
    </div>
  );
}
