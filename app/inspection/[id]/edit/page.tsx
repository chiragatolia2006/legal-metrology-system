"use client";

import { useEffect, useState } from "react";

export default function EditInspectionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [inspection, setInspection] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    productName: "",
    brand: "",
    barcode: "",
    category: "",
    packSize: "",
  });

  useEffect(() => {
    const loadInspection = async () => {
      try {
        const { id } = await params;

        const response = await fetch(`/api/inspections/${id}`);
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Inspection not found");
        }

        setInspection(data.inspection);

        setForm({
          productName: data.inspection.productName || "",
          brand: data.inspection.brand || "",
          barcode: data.inspection.barcode || "",
          category: data.inspection.category || "",
          packSize: data.inspection.packSize || "",
        });
      } catch (error) {
        console.error(error);
        setMessage("Inspection load nahi ho paayi.");
      } finally {
        setLoading(false);
      }
    };

    loadInspection();
  }, [params]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      setMessage("");

      const { id } = await params;

      const response = await fetch(`/api/inspections/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Update failed");
      }

      setInspection(data.inspection);
      setMessage("Inspection updated successfully ✅");
    } catch (error) {
      console.error(error);
      setMessage("Inspection update nahi ho paayi ❌");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-500">
          Loading inspection...
        </p>
      </main>
    );
  }

  if (!inspection) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-xl bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-bold text-red-700">
            Inspection Not Found
          </h1>

          <a
            href="/dashboard"
            className="mt-5 inline-block rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white"
          >
            ← Back to Dashboard
          </a>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">
              GOVERNMENT OF INDIA
            </p>

            <h1 className="text-lg font-bold text-blue-950">
              Legal Metrology Compliance System
            </h1>
          </div>

          <a
            href={`/inspection/${inspection._id}`}
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            ← Inspection Details
          </a>
        </div>
      </header>

      {/* Content */}
      <div className="mx-auto max-w-4xl px-6 py-10">
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-700">
            EDIT INSPECTION
          </p>

          <h2 className="mt-1 text-3xl font-bold text-blue-950">
            Update Inspection
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Update the inspection information and save your changes.
          </p>
        </div>

        {/* Form */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Product Information
          </h3>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {/* Product Name */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Product Name
              </label>

              <input
                name="productName"
                value={form.productName}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            {/* Brand */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Brand
              </label>

              <input
                name="brand"
                value={form.brand}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            {/* Barcode */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Barcode
              </label>

              <input
                name="barcode"
                value={form.barcode}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-sm font-semibold text-slate-700">
                Category
              </label>

              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>

            {/* Pack Size */}
            <div className="sm:col-span-2">
              <label className="text-sm font-semibold text-slate-700">
                Pack Size
              </label>

              <input
                name="packSize"
                value={form.packSize}
                onChange={handleChange}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-600"
              />
            </div>
          </div>

          {/* Message */}
          {message && (
            <div className="mt-6 rounded-lg bg-slate-50 p-4 text-sm font-medium text-slate-700">
              {message}
            </div>
          )}

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save Changes ✓"}
            </button>

            <a
              href={`/inspection/${inspection._id}`}
              className="rounded-lg border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}