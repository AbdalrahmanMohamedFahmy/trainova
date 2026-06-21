
export default function Design() {
  return (
    <div className="min-h-screen bg-primarybg text-primarytx p-10 space-y-12">
      {/* HEADER */}
      <div>
        <h1>Design Tokens</h1>
        <p className="label">Use this as your visual reference</p>
      </div>

      {/* =========================
          COLORS
      ========================= */}
      <div className="space-y-4">
        <h2>Colors</h2>
        <div className="grid grid-cols-5 gap-4">

          <ColorBox name="primarybg" className="bg-primarybg border" />
          <ColorBox name="secondarybg" className="bg-secondarybg" />
          <ColorBox name="surfacebg" className="bg-surfacebg" />
          <ColorBox name="elevatedbg" className="bg-elevatedbg" />
          <ColorBox name="success" className="bg-[var(--success)]" />
          <ColorBox name="warning" className="bg-[var(--warning)]" />
          <ColorBox name="danger" className="bg-danger" />
          <ColorBox name="info" className="bg-info" />

        </div>
      </div>

      {/* =========================
          TYPOGRAPHY
      ========================= */}
      <div className="space-y-4">
        <h2>Typography</h2>

        <div className="space-y-2">
          <h1>h1 - Heading Large</h1>
          <h2>h2 - Heading Medium</h2>
          <h3>h3 - Heading Small</h3>
          <p>p - Paragraph text</p>
          <span className="label">label - small text</span>
        </div>
      </div>

      {/* =========================
          BUTTONS
      ========================= */}
      <div className="space-y-4">
        <h2>Buttons</h2>
        <div className="flex gap-4">
          <button className="btn btn-primary">btn-primary</button>
          <button className="btn btn-secondary">btn-secondary</button>
          <button className="btn btn-ghost">btn-ghost</button>
        </div>
      </div>

      {/* =========================
          BADGES
      ========================= */}
      <div className="space-y-4">
        <h2>Badges</h2>
        <div className="flex gap-3">
          <span className="badge badge-success">success</span>
          <span className="badge badge-secondary">secondary</span>
          <span className="badge badge-warning">warning</span>
          <span className="badge badge-danger">danger</span>
          <span className="badge badge-info">info</span>
        </div>
      </div>

      {/* =========================
          PROGRESS
      ========================= */}
      <div className="space-y-4">
        <h2>Progress</h2>
        <div className="progress-bar w-1/2">
          <div className="progress-value" style={{ width: "60%" }} />
        </div>
      </div>

      {/* =========================
          CARDS
      ========================= */}
      <div className="space-y-4">
        <h2>Cards</h2>
        <div className="grid grid-cols-3 gap-6">
          <div className="card">card</div>
          <div className="card-elevated">card-elevated</div>
          <div className="card-glass">card-glass</div>
        </div>
      </div>

      {/* =========================
          SIDEBAR
      ========================= */}
      <div className="space-y-4">
        <h2>Sidebar</h2>
        <div className="w-60 space-y-2">
          <div className="p-3 rounded-xl sidebar-active">sidebar-active</div>
          <div className="p-3 rounded-xl hover:bg-white/5">default</div>
        </div>
      </div>
    </div>
  );
}

function ColorBox({ name, className }: { name: string; className: string }) {
  return (
    <div className="space-y-2">
      <div className={`h-20 rounded-xl ${className}`} />
      <p className="text-xs text-mutedtx">{name}</p>
    </div>
  );
}
