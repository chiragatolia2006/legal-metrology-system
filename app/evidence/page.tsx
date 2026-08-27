"use client";

import { useEffect, useRef, useState } from "react";

export default function EvidencePage() {
  const [image, setImage] = useState<string | null>(null);
  const [product, setProduct] = useState<any>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const savedProduct = localStorage.getItem("inspectionProduct");

    if (savedProduct) {
      setProduct(JSON.parse(savedProduct));
    }
  }, []);

  const handleImageChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setImage(imageUrl);

    // Save evidence image reference
    localStorage.setItem("inspectionEvidenceImage", imageUrl);
  };

  const continueToAssessment = () => {
    if (!image) {
      alert("Please capture or upload a product image first.");
      return;
    }

    window.location.href = "/assessment";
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

      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-700">
            INSPECTION WORKFLOW
          </p>

          <h2 className="mt-1 text-3xl font-bold text-blue-950">
            Capture Evidence
          </h2>

          <p className="mt-2 max-w-2xl text-slate-600">
            Capture clear images of the product package and its mandatory
            declarations for inspection verification.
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
            <span className="text-blue-700">Assessment</span>
            <span className="text-slate-500">Review</span>
          </div>
        </div>

        {/* Saved Product Details */}
        {product && (
          <section className="mb-6 rounded-2xl border border-green-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Product Details
            </h3>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Product Name
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {product.productName || "Not entered"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Brand
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {product.brand || "Not entered"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Category
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {product.category || "Not entered"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Pack Size
                </p>
                <p className="mt-1 font-semibold text-slate-900">
                  {product.packSize || "Not entered"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4 sm:col-span-2">
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Barcode / GTIN
                </p>
                <p className="mt-1 break-all font-semibold text-slate-900">
                  {product.barcode || "Not entered"}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Evidence */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-xl font-bold text-slate-900">
            Required Evidence
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            Upload a clear image of the product package for the inspection.
          </p>

          <div className="mt-6">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleImageChange}
              className="hidden"
            />

            {!image ? (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex min-h-[300px] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-blue-300 bg-blue-50 px-6 text-center transition hover:border-blue-500 hover:bg-blue-100"
              >
                <div className="text-6xl">📸</div>

                <h4 className="mt-4 text-lg font-bold text-blue-950">
                  Capture Product Image
                </h4>

                <p className="mt-2 max-w-md text-sm text-slate-600">
                  Click here to open the camera or choose an image from your
                  device.
                </p>

                <span className="mt-5 rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white">
                  Open Camera / Upload
                </span>
              </button>
            ) : (
              <div className="overflow-hidden rounded-xl border border-slate-200">
                <img
                  src={image}
                  alt="Inspection evidence"
                  className="max-h-[500px] w-full object-contain bg-slate-950"
                />

                <div className="flex flex-col gap-3 p-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex-1 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Retake / Change Image
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setImage(null);
                      localStorage.removeItem("inspectionEvidenceImage");
                    }}
                    className="rounded-lg border border-red-200 px-5 py-3 font-semibold text-red-600 hover:bg-red-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Checklist */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Evidence Checklist
          </h3>

          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
              <span className="text-xl">📦</span>
              <span className="text-sm font-medium text-slate-700">
                Front of package
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
              <span className="text-xl">🏷️</span>
              <span className="text-sm font-medium text-slate-700">
                Mandatory declarations / label
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-4">
              <span className="text-xl">🔢</span>
              <span className="text-sm font-medium text-slate-700">
                Batch / barcode information
              </span>
            </div>
          </div>
        </section>

        {/* Continue */}
        <button
          type="button"
          onClick={continueToAssessment}
          className={`mt-6 w-full rounded-lg px-5 py-3 font-semibold text-white transition ${
            image
              ? "bg-blue-900 hover:bg-blue-800"
              : "cursor-not-allowed bg-slate-300"
          }`}
        >
          Continue to Assessment →
        </button>

        {/* Notice */}
        <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <span className="text-xl">ℹ️</span>

            <div>
              <h3 className="font-semibold text-amber-900">
                Evidence Quality
              </h3>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                Make sure the product label is clearly visible and the image
                is sharp enough for verification.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}