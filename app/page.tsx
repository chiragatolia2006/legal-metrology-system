export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-sm font-semibold text-blue-900">
              Government of India
            </p>
            <p className="text-xs text-slate-500">
              Ministry of Consumer Affairs, Food & Public Distribution
            </p>
          </div>

          <a
            href="/login"
            className="rounded-lg bg-blue-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
          >
            Sign In
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 inline-flex rounded-full bg-blue-100 px-4 py-2 text-sm font-medium text-blue-900">
              Department of Consumer Affairs
            </div>

            <h1 className="text-4xl font-bold leading-tight text-blue-950 sm:text-5xl">
              Legal Metrology Package
              <span className="block text-blue-700">
                Compliance System
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              An AI-assisted platform that helps authorized Legal Metrology
              officers inspect packaged commodities, extract label
              declarations, preserve evidence, and perform preliminary
              compliance assessments.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="/login"
                className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-800"
              >
                Sign In to System
              </a>

              <a
                href="#how-it-works"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
              >
                How It Works
              </a>
            </div>
          </div>

          {/* Overview Card */}
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xl">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                ⚖️
              </div>

              <div>
                <h2 className="font-bold text-slate-900">
                  Officer Assistance Platform
                </h2>
                <p className="text-sm text-slate-500">
                  Faster • Evidence-based • Human reviewed
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                "Capture or upload product label evidence",
                "Extract declarations using OCR and image analysis",
                "Validate declarations against configurable rules",
                "Review findings and preserve inspection evidence",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 rounded-lg bg-slate-50 p-4"
                >
                  <span className="mt-0.5 text-green-600">✓</span>
                  <p className="text-sm text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-semibold text-blue-700">KEY CAPABILITIES</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-950">
            Modern tools for field inspections
          </h2>
          <p className="mt-4 text-slate-600">
            Designed to support officers throughout the inspection,
            verification, evidence and reporting process.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: "📷",
              title: "Image & OCR Analysis",
              text: "Extract product declarations from package images and listings.",
            },
            {
              icon: "📋",
              title: "Rule-Based Checks",
              text: "Perform configurable preliminary checks against applicable rules.",
            },
            {
              icon: "🔐",
              title: "Evidence Vault",
              text: "Securely preserve images, documents, annotations and audit history.",
            },
            {
              icon: "📊",
              title: "Reports & Analytics",
              text: "Generate inspection reports and monitor enforcement activity.",
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="text-3xl">{feature.icon}</div>
              <h3 className="mt-4 font-bold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {feature.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-blue-950 text-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center">
            <p className="font-semibold text-sky-300">INSPECTION WORKFLOW</p>
            <h2 className="mt-2 text-3xl font-bold">
              From inspection to report
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-5">
            {[
              "Start Inspection",
              "Capture Evidence",
              "OCR & Analysis",
              "Officer Verification",
              "Report & Review",
            ].map((step, index) => (
              <div key={step} className="relative">
                <div className="rounded-xl border border-blue-800 bg-blue-900/50 p-6 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-white font-bold text-blue-950">
                    {index + 1}
                  </div>
                  <h3 className="mt-4 font-semibold">{step}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-b border-slate-200 bg-amber-50">
        <div className="mx-auto max-w-7xl px-6 py-8">
          <div className="rounded-xl border border-amber-200 bg-white p-6">
            <h2 className="font-bold text-amber-900">
              Important Legal Disclaimer
            </h2>

            <p className="mt-2 leading-7 text-slate-700">
              The system provides automated preliminary assessment. Final
              determination is subject to review by authorized Legal Metrology
              officers.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold text-slate-700">
              Department of Consumer Affairs
            </p>
            <p>Government of India</p>
          </div>

          <div className="flex gap-5">
            <span>Privacy Notice</span>
            <span>Accessibility</span>
            <span>Authorized Use</span>
          </div>

          <p>Legal Metrology Compliance System</p>
        </div>
      </footer>
    </main>
  );
}