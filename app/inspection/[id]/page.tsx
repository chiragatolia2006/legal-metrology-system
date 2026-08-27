"use client";

import { useEffect, useState } from "react";

export default function InspectionDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [inspection, setInspection] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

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
          throw new Error(data.message || "Inspection not found");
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
        setError("Inspection details load nahi ho paayi.");
      } finally {
        setLoading(false);
      }
    };

    loadInspection();
  }, [params]);

  const handleSave = async () => {
    try {
      setSaving(true);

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
      setEditing(false);

      alert("Inspection updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Inspection update nahi ho paayi.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this inspection?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      setDeleting(true);

      const { id } = await params;

      const response = await fetch(`/api/inspections/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Delete failed");
      }

      alert("Inspection deleted successfully!");

      window.location.href = "/dashboard";
    } catch (error) {
      console.error(error);
      alert("Inspection delete nahi ho paayi.");
    } finally {
      setDeleting(false);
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

  if (error || !inspection) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="rounded-xl border border-red-200 bg-white p-8 text-center shadow-sm">
          <div className="text-4xl">⚠️</div>

          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Inspection Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            {error}
          </p>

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
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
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

      {/* Content */}
      <div className="mx-auto max-w-5xl px-6 py-10">
        {/* Heading */}
        <div className="mb-8">
          <p className="text-sm font-semibold text-blue-700">
            INSPECTION DETAILS
          </p>

          <h2 className="mt-1 text-3xl font-bold text-blue-950">
            Inspection Record
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            View and update inspection information.
          </p>
        </div>

        {/* Inspection ID + Status */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase text-slate-500">
                Inspection ID
              </p>

              <p className="mt-1 text-xl font-bold text-blue-700">
                LM-
                {inspection._id.slice(-8).toUpperCase()}
              </p>
            </div>

            <span
              className={`w-fit rounded-full px-4 py-2 text-xs font-bold ${
                inspection.status === "submitted"
                  ? "bg-green-100 text-green-700"
                  : "bg-amber-100 text-amber-700"
              }`}
            >
              {inspection.status === "submitted"
                ? "Submitted"
                : inspection.status}
            </span>
          </div>
        </section>

        {/* Product Information */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Product Information
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Product details saved in MongoDB.
              </p>
            </div>

            {!editing && (
              <button
                type="button"
                onClick={() => setEditing(true)}
                className="rounded-lg bg-blue-900 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800"
              >
                ✏️ Edit Inspection
              </button>
            )}
          </div>

          {editing ? (
            <div className="mt-6 space-y-5">
              {/* Product Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Product Name
                </label>

                <input
                  type="text"
                  value={form.productName}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      productName: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Brand */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Brand
                </label>

                <input
                  type="text"
                  value={form.brand}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      brand: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Barcode */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Barcode
                </label>

                <input
                  type="text"
                  value={form.barcode}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      barcode: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Category */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Category
                </label>

                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      category: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                >
                  <option value="">Select category</option>
                  <option value="Food & Grocery">
                    Food & Grocery
                  </option>
                  <option value="Beverages">
                    Beverages
                  </option>
                  <option value="Household Products">
                    Household Products
                  </option>
                  <option value="Personal Care">
                    Personal Care
                  </option>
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
                  value={form.packSize}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      packSize: e.target.value,
                    })
                  }
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Save / Cancel */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={handleSave}
                  disabled={saving}
                  className="flex-1 rounded-lg bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "💾 Save Changes"}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditing(false);

                    setForm({
                      productName: inspection.productName || "",
                      brand: inspection.brand || "",
                      barcode: inspection.barcode || "",
                      category: inspection.category || "",
                      packSize: inspection.packSize || "",
                    });
                  }}
                  className="flex-1 rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Product Name
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {inspection.productName || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Brand
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {inspection.brand || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Barcode
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {inspection.barcode || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Category
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {inspection.category || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Pack Size
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {inspection.packSize || "—"}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase text-slate-500">
                  Created
                </p>

                <p className="mt-1 font-semibold text-slate-900">
                  {inspection.createdAt
                    ? new Date(
                        inspection.createdAt
                      ).toLocaleString("en-IN")
                    : "—"}
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Assessment */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Assessment
          </h3>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              ["Product Name", inspection.assessment?.productName],
              ["MRP", inspection.assessment?.mrp],
              ["Net Quantity", inspection.assessment?.netQuantity],
              ["Manufacturer", inspection.assessment?.manufacturer],
              ["Customer Care", inspection.assessment?.customerCare],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-lg bg-slate-50 p-4"
              >
                <span className="text-sm font-medium text-slate-700">
                  {label}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    value
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {value ? "✓ Present" : "✕ Missing"}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Evidence */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-bold text-slate-900">
            Evidence
          </h3>

          {inspection.evidenceImage ? (
            <img
              src={inspection.evidenceImage}
              alt="Inspection evidence"
              className="mt-5 max-h-[500px] w-full rounded-xl object-contain"
            />
          ) : (
            <div className="mt-5 rounded-xl bg-slate-50 p-8 text-center">
              <div className="text-4xl">📷</div>

              <p className="mt-3 text-sm font-medium text-slate-600">
                No evidence image uploaded.
              </p>
            </div>
          )}
        </section>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="inline-flex rounded-lg bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "🗑️ Delete Inspection"}
          </button>

          <a
            href="/dashboard"
            className="inline-flex rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            ← Back to Dashboard
          </a>
        </div>
      </div>
    </main>
  );
}