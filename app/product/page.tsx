"use client";

import { useEffect, useState } from "react";

export default function ProductPage() {
  const [barcode, setBarcode] = useState("");

  const [productName, setProductName] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");
  const [packSize, setPackSize] = useState("");

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("barcode");

    if (code) {
      setBarcode(code);
    }
  }, []);

  const handleContinue = async () => {
    try {
      setSaving(true);

      const response = await fetch("/api/inspections", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          barcode,
          productName,
          brand,
          category,
          packSize,
          evidenceImage: "",
          assessment: {},
          status: "pending",
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to save inspection");
      }

      console.log("Inspection created:", data.inspection);

      window.location.href = "/evidence";
    } catch (error) {
      console.error("Save inspection error:", error);

      alert("Product details save nahi ho paayi. Please try again.");
    } finally {
      setSaving(false);
    }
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
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-700">
            INSPECTION WORKFLOW
          </p>

          <h2 className="mt-1 text-3xl font-bold text-blue-950">
            Product Details
          </h2>

          <p className="mt-2 max-w-2xl text-slate-600">
            Review the identified product information before continuing to
            evidence capture.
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
              2
            </div>

            <div className="h-px flex-1 bg-slate-200" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-sm font-bold text-slate-400">
              3
            </div>

            <div className="h-px flex-1 bg-slate-200" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-sm font-bold text-slate-400">
              4
            </div>
          </div>

          <div className="mt-3 grid grid-cols-4 text-center text-xs font-medium">
            <span className="text-blue-700">Identify</span>
            <span className="text-blue-700">Evidence</span>
            <span className="text-slate-500">Assessment</span>
            <span className="text-slate-500">Review</span>
          </div>
        </div>

        {/* Barcode */}
        <section className="rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-3xl">
              ✅
            </div>

            <div>
              <h3 className="text-xl font-bold text-slate-900">
                Product Identified
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Barcode successfully received from the inspection workflow.
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Barcode / GTIN
            </p>

            <p className="mt-2 break-all text-2xl font-bold text-blue-950">
              {barcode || "No barcode received"}
            </p>
          </div>
        </section>

        {/* Product Information */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Product Information
          </h3>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {/* Product Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Product Name
              </label>

              <input
                type="text"
                placeholder="Product name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Brand */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Brand
              </label>

              <input
                type="text"
                placeholder="Brand name"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Category */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Product Category
              </label>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              >
                <option value="">Select category</option>
                <option value="Food & Grocery">Food & Grocery</option>
                <option value="Beverages">Beverages</option>
                <option value="Household Products">
                  Household Products
                </option>
                <option value="Personal Care">Personal Care</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Pack Size */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pack Size
              </label>

              <input
                type="text"
                placeholder="Example: 500 g"
                value={packSize}
                onChange={(e) => setPackSize(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
        </section>

        {/* Action */}
        <button
          type="button"
          onClick={handleContinue}
          disabled={saving}
          className="mt-6 w-full rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {saving ? "Saving Product Details..." : "Continue to Evidence →"}
        </button>

        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <span className="text-xl">ℹ️</span>

            <div>
              <h3 className="font-semibold text-amber-900">
                Next Step
              </h3>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                The next stage will allow the inspection officer to capture
                package images and supporting evidence.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}