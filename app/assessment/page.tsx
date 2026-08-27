"use client";

import { useState } from "react";

export default function AssessmentPage() {
  const [checks, setChecks] = useState({
    productName: false,
    mrp: false,
    netQuantity: false,
    manufacturer: false,
    customerCare: false,
  });

  const allChecked = Object.values(checks).every(Boolean);

  const toggleCheck = (key: keyof typeof checks) => {
    setChecks((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              GOVERNMENT OF INDIA
            </p>

            <h1 className="text-lg font-bold text-blue-950">
              Legal Metrology Compliance System
            </h1>
          </div>

          <a
            href="/dashboard"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Dashboard
          </a>
        </div>
      </header>

      {/* Page */}
      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-700">
            INSPECTION WORKFLOW
          </p>

          <h2 className="mt-1 text-3xl font-bold text-blue-950">
            Preliminary Assessment
          </h2>

          <p className="mt-2 max-w-2xl text-slate-600">
            Verify the mandatory declarations visible on the product package
            before completing the inspection review.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              ✓
            </div>

            <div className="h-px flex-1 bg-blue-900" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              ✓
            </div>

            <div className="h-px flex-1 bg-blue-900" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              ✓
            </div>

            <div className="h-px flex-1 bg-blue-900" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              4
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 text-center text-xs font-medium">
            <span className="text-blue-700">Identify</span>
            <span className="text-blue-700">Evidence</span>
            <span className="text-blue-700">Assessment</span>
            <span className="text-blue-700">Review</span>
          </div>
        </div>

        {/* Product summary */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
              📦
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Product Declaration Check
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Check whether the required information is visible and
                readable on the package.
              </p>
            </div>
          </div>

          {/* Checks */}
          <div className="mt-6 space-y-3">
            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checks.productName}
                onChange={() => toggleCheck("productName")}
                className="h-5 w-5 accent-blue-900"
              />

              <div>
                <p className="font-semibold text-slate-900">
                  Product Name
                </p>

                <p className="text-sm text-slate-500">
                  Product name is clearly declared.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checks.mrp}
                onChange={() => toggleCheck("mrp")}
                className="h-5 w-5 accent-blue-900"
              />

              <div>
                <p className="font-semibold text-slate-900">
                  Maximum Retail Price (MRP)
                </p>

                <p className="text-sm text-slate-500">
                  MRP is present and readable.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checks.netQuantity}
                onChange={() => toggleCheck("netQuantity")}
                className="h-5 w-5 accent-blue-900"
              />

              <div>
                <p className="font-semibold text-slate-900">
                  Net Quantity
                </p>

                <p className="text-sm text-slate-500">
                  Declared net quantity is visible.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checks.manufacturer}
                onChange={() => toggleCheck("manufacturer")}
                className="h-5 w-5 accent-blue-900"
              />

              <div>
                <p className="font-semibold text-slate-900">
                  Manufacturer / Packer Details
                </p>

                <p className="text-sm text-slate-500">
                  Relevant manufacturer or packer information is visible.
                </p>
              </div>
            </label>

            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-slate-200 p-4 transition hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checks.customerCare}
                onChange={() => toggleCheck("customerCare")}
                className="h-5 w-5 accent-blue-900"
              />

              <div>
                <p className="font-semibold text-slate-900">
                  Consumer Care Information
                </p>

                <p className="text-sm text-slate-500">
                  Consumer care contact information is visible.
                </p>
              </div>
            </label>
          </div>
        </section>

        {/* Status */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Assessment Status
          </h3>

          <div
            className={`mt-4 rounded-xl p-5 ${
              allChecked
                ? "border border-green-200 bg-green-50"
                : "border border-amber-200 bg-amber-50"
            }`}
          >
            <div className="flex gap-3">
              <span className="text-2xl">
                {allChecked ? "✅" : "⚠️"}
              </span>

              <div>
                <p
                  className={`font-bold ${
                    allChecked ? "text-green-900" : "text-amber-900"
                  }`}
                >
                  {allChecked
                    ? "All declaration checks completed"
                    : "Assessment incomplete"}
                </p>

                <p
                  className={`mt-1 text-sm ${
                    allChecked ? "text-green-800" : "text-amber-800"
                  }`}
                >
                  {allChecked
                    ? "The inspection is ready for final review."
                    : "Complete all checks before continuing to the final review."}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Continue */}
        <button
          type="button"
          disabled={!allChecked}
          onClick={() => {
            window.location.href = "/review";
          }}
          className={`mt-6 w-full rounded-lg px-5 py-3 font-semibold text-white transition ${
            allChecked
              ? "bg-blue-900 hover:bg-blue-800"
              : "cursor-not-allowed bg-slate-300"
          }`}
        >
          Continue to Final Review →
        </button>

        {/* Notice */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <span className="text-xl">ℹ️</span>

            <div>
              <h3 className="font-semibold text-amber-900">
                Preliminary Assessment
              </h3>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                These checks support the inspection workflow. Final
                compliance determination should be based on officer
                verification and applicable legal requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}