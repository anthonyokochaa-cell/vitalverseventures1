import { Calendar, Mail, Phone } from 'lucide-react'

export default function App() {
  return (
    <div className="min-h-screen bg-[#0b1f17] text-[#e7fbe9]">
      {/* NAV */}
      <header className="sticky top-0 z-50 bg-[#0b1f17]/85 backdrop-blur border-b border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-block h-6 w-6 border-b-4 border-l-4 border-[#60f178] -mt-1"/>
            <span className="text-[#60f178] font-semibold">Vitalverse Ventures</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm text-white/80">
            <a href="#about" className="hover:text-white">About</a>
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>
          <a href="#book" className="hidden md:inline rounded-xl bg-[#60f178] px-4 py-2 text-[#0b1f17] font-semibold">Book</a>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-5xl px-4 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
          Healthcare Staffing <span className="text-[#60f178]">& Solutions</span>—From Clinics to ORs
        </h1>
        <p className="mt-4 text-white/90 max-w-3xl mx-auto text-lg">
          We recruit and place <span className="text-white">surgeons, clinicians, and operational leaders</span>—and deliver implementation support for <span className="text-white">dental, hospital, nonprofit, and allied health</span>. Clear fees, quick interviews, quality hires.
        </p>
        <div className="mt-6 text-white/70 text-sm max-w-3xl mx-auto">
          <div className="grid gap-2 md:grid-cols-3">
            <div className="bg-[#0f241c] border border-white/10 rounded-xl px-4 py-3">Surgeon & Physician Search • Direct Hire • Temp-to-Perm</div>
            <div className="bg-[#0f241c] border border-white/10 rounded-xl px-4 py-3">Surgeons, Physicians, NPs/PAs, Practice Leaders, Clinical & Admin Teams</div>
            <div className="bg-[#0f241c] border border-white/10 rounded-xl px-4 py-3">Nationwide • Global network</div>
          </div>
        </div>
        <div className="mt-8 flex items-center justify-center gap-3">
          <a href="#book" className="rounded-2xl bg-[#60f178] px-5 py-3 font-semibold text-[#0b1f17]">Book a call</a>
          <a href="#services" className="rounded-2xl border border-white/15 px-5 py-3 font-semibold text-white/90">See services</a>
        </div>
      </section>

      {/* STRIP */}
      <section id="about" className="bg-[#0f241c] border-y border-white/10">
        <div className="mx-auto max-w-5xl px-4 py-12 grid md:grid-cols-3 gap-6 text-sm">
          <Block title="Fast placements" text="Lean pipeline. Active sourcing on LinkedIn. Interviews in days, not weeks."/>
          <Block title="Dental-first, not dental-only" text="Deep dental operations expertise plus broader healthcare reach."/>
          <Block title="Simple pricing" text="Direct hire, temp-to-perm, or retained search—no fluff, no hidden fees."/>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-center">What we do</h2>
        <p className="mt-2 text-center text-white/75">Staffing is the engine; healthcare solutions amplify outcomes.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <Card title="Surgeon & Provider Search" points={["Ortho, OMFS, General, more", "Physicians, NPs/PAs", "Confidential retained or contingency"]} />
          <Card title="Healthcare & Dental Staffing" points={["Front office to clinical", "Managers & practice leaders", "Temp-to-perm & direct hire"]} />
          <Card title="Implementation & Ops Consulting" points={["Practice build-outs & SOPs", "Billing/insurance workflows", "Hiring plans, strategy & growth"]} />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-white/10 p-6 bg-[#0f241c]">
            <h4 className="font-semibold text-lg">Roles we place</h4>
            <ul className="mt-3 space-y-2 text-white/75 text-sm">
              <li>• Surgeons (Oral & Maxillofacial, Ortho, General, more)</li>
              <li>• Physicians, NPs & PAs</li>
              <li>• Dental Assistant & Hygienist</li>
              <li>• Office/Practice Manager & Administrators</li>
              <li>• Billing/RevCycle, Front Desk, Coordinators</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 p-6 bg-[#0f241c]">
            <h4 className="font-semibold text-lg">Who we serve</h4>
            <ul className="mt-3 space-y-2 text-white/75 text-sm">
              <li>• Dental practices & DSOs</li>
              <li>• Hospitals, surgery centers & specialty clinics</li>
              <li>• Community health & nonprofit providers</li>
            </ul>
          </div>
        </div>
      </section>

      {/* BOOK */}
      <section id="book" className="mx-auto max-w-5xl px-4 pb-16">
        <div className="rounded-2xl border border-white/10 p-8 text-center bg-[#0f241c]">
          <h3 className="text-2xl font-bold">Ready to hire or scale operations?</h3>
          <p className="mt-2 text-white/70">Book a call—Tony leads recruitment; our co-founder leads implementation. Global network, fast execution.</p>
          <a href="https://calendly.com/vitalverseventures" target="_blank" className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#60f178] px-5 py-3 font-semibold text-[#0b1f17]">
            <Calendar className="h-5 w-5"/> Book on Calendly
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-5xl px-4 pb-24">
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-2xl font-bold">Contact</h3>
            <p className="mt-2 text-white/75">Recruitment is led by Tony (surgeons to support staff). Implementation & ops consulting is led by our co-founder, currently building a dental implementation center end-to-end—from hiring and furniture/build-out to strategy and sales.</p>
            <div className="mt-6 space-y-2 text-white/85 text-sm">
              <p className="flex items-center gap-2"><Phone className="h-4 w-4 text-[#60f178]"/> 312-257-5100</p>
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-[#60f178]"/> tonyokochaa@gmail.com</p>
            </div>
          </div>
          {/* Email form via FormSubmit.co (no account needed) */}
          <form action="https://formsubmit.co/tonyokochaa@gmail.com" method="POST" className="bg-[#0f241c] rounded-2xl border border-white/10 p-6">
            {/* formsubmit options */}
            <input type="hidden" name="_captcha" value="false" />
            <input type="hidden" name="_template" value="table" />
            <input type="hidden" name="_subject" value="New inquiry from Vitalverse Ventures site" />
            <input type="hidden" name="_next" value="https://calendly.com/vitalverseventures" />
            <div className="grid gap-3">
              <input name="name" placeholder="Your name" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" required />
              <input type="email" name="email" placeholder="Email" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" required />
              <input name="company" placeholder="Company / Practice" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" />
              <textarea name="message" rows={4} placeholder="What roles or solutions are you looking for?" className="rounded-lg bg-[#0b1f17] border border-white/10 px-4 py-3 outline-none" required />
              <button className="rounded-xl bg-[#60f178] px-5 py-3 font-semibold text-[#0b1f17]">Send</button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Vitalverse Ventures
      </footer>
    </div>
  )
}

function Card({ title, points }) {
  return (
    <div className="rounded-2xl border border-white/10 p-6 bg-[#0f241c]">
      <h4 className="font-semibold text-lg text-white">{title}</h4>
      <ul className="mt-3 space-y-2 text-white/75 text-sm">
        {points.map((p, i) => (<li key={i}>• {p}</li>))}
      </ul>
    </div>
  )
}

function Block({ title, text }) {
  return (
    <div>
      <h4 className="text-white font-semibold">{title}</h4>
      <p className="mt-1 text-white/70">{text}</p>
    </div>
  )
}
