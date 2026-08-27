"use client";

import { useState } from "react";

export default function ReviewPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  if (submitted) {
    return (
      <main className="min-h-screen bg-slate-50">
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

        <div className="mx-auto max-w-3xl px-6 py-20">
          <div className="rounded-2xl border border-green-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-4xl">
              ✓
            </div>

            <h2 className="mt-6 text-3xl font-bold text-green-900">
              Inspection Submitted
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-slate-600">
              The inspection record has been successfully submitted for
              further verification and processing.
            </p>

            <div className="mt-6 rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Inspection Reference
              </p>

              <p className="mt-2 text-xl font-bold text-blue-950">
                INS-2026-00001
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                window.location.href = "/dashboard";
              }}
              className="mt-6 w-full rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
            >
              Return to Dashboard
            </button>
          </div>
        </div>
      </main>
    );
  }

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
            Final Review
          </h2>

          <p className="mt-2 max-w-2xl text-slate-600">
            Review the inspection information before submitting the inspection
            record.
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
              ✓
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
          <h3 className="text-lg font-bold text-slate-900">
            1. Product Identification
          </h3>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Product
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                Sample Packaged Product
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Brand
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                Sample Brand
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Barcode / GTIN
              </p>

              <p className="mt-1 break-all font-semibold text-slate-900">
                8901234567890
              </p>
            </div>

            <div className="rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Category
              </p>

              <p className="mt-1 font-semibold text-slate-900">
                Food & Grocery
              </p>
            </div>
          </div>
        </section>

        {/* Evidence */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">
              2. Evidence
            </h3>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
              Ready
            </span>
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 p-5">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📸</span>

              <div>
                <p className="font-semibold text-slate-900">
                  Product package image
                </p>

                <p className="text-sm text-slate-500">
                  Evidence captured during inspection.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Assessment */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900">
              3. Assessment
            </h3>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-800">
              Completed
            </span>
          </div>

          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50 p-5">
            <p className="font-bold text-blue-950">
              Declaration checks completed
            </p>

            <p className="mt-1 text-sm text-blue-800">
              The required declaration verification checklist has been
              completed by the inspecting officer.
            </p>
          </div>
        </section>

        {/* Officer declaration */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Officer Declaration
          </h3>

          <label className="mt-5 flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 h-5 w-5 accent-blue-900"
            />

            <span className="text-sm leading-6 text-slate-700">
              I confirm that the information and evidence recorded during
              this inspection are accurate to the best of my knowledge and
              have been reviewed before submission.
            </span>
          </label>
        </section>

        {/* Submit */}
        {/* Submit */}
<button
  type="button"
  disabled={submitting}
  onClick={async () => {
    try {
      setSubmitting(true);

      const response = await fetch("/api/inspections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          barcode: "8901234567890",
          productName: "Sample Packaged Product",
          brand: "Sample Brand",
          category: "Food & Grocery",
          packSize: "500 g",

          assessment: {
            productName: true,
            mrp: true,
            netQuantity: true,
            manufacturer: true,
            customerCare: true,
          },

          status: "submitted",
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Submission failed");
      }

      console.log("Inspection saved:", data);

      setSubmitted(true);
    } catch (error) {
      console.error("Submit error:", error);

      alert("Inspection save nahi ho paayi. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }}
  className="mt-6 w-full rounded-lg bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800 disabled:cursor-not-allowed disabled:bg-slate-400"
>
  {submitting ? "Submitting..." : "Submit Inspection ✓"}
</button>

<p className="mt-3 text-center text-xs text-slate-500">
  Please review all information carefully before submitting.
</p>
      </div>
    </main>
  );
}