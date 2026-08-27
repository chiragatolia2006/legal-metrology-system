"use client";

import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";

export default function NewInspectionPage() {
  const [method, setMethod] = useState<"scan" | "manual">("scan");
  const [scannerActive, setScannerActive] = useState(false);
  const [scannedCode, setScannedCode] = useState("");

  const scannerRef = useRef<Html5Qrcode | null>(null);

  const startScanner = async () => {
    try {
      if (scannerRef.current) {
        return;
      }

      setScannedCode("");
      setScannerActive(true);

      const scanner = new Html5Qrcode("reader");

      scannerRef.current = scanner;

      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: {
            width: 300,
            height: 150,
          },
          aspectRatio: 1.777778,
        },
        async (decodedText) => {
          console.log("Scanned:", decodedText);

          setScannedCode(decodedText);

          try {
            if (scannerRef.current) {
              await scannerRef.current.stop();
              await scannerRef.current.clear();
            }
          } catch (error) {
            console.log("Scanner cleanup:", error);
          }

          scannerRef.current = null;
          setScannerActive(false);
        },
        () => {
          // Continuous scan errors are ignored.
        }
      );
    } catch (error) {
      console.error("Camera scanner error:", error);

      scannerRef.current = null;
      setScannerActive(false);

      alert(
        "Camera start nahi ho paayi. Please browser camera permission allow karein."
      );
    }
  };

  const stopScanner = async () => {
    if (!scannerRef.current) {
      setScannerActive(false);
      return;
    }

    try {
      await scannerRef.current.stop();
      await scannerRef.current.clear();
    } catch (error) {
      console.log("Scanner stop error:", error);
    }

    scannerRef.current = null;
    setScannerActive(false);
  };

  useEffect(() => {
    return () => {
      if (scannerRef.current) {
        scannerRef.current
          .stop()
          .then(() => scannerRef.current?.clear())
          .catch(() => {});
      }
    };
  }, []);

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
            Start New Inspection
          </h2>

          <p className="mt-2 max-w-2xl text-slate-600">
            Identify the packaged product using a barcode scanner or enter
            product information manually before beginning evidence capture.
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-900 text-sm font-bold text-white">
              1
            </div>

            <div className="h-px flex-1 bg-slate-200" />

            <div className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300 text-sm font-bold text-slate-400">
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

          <div className="mt-3 grid grid-cols-4 text-center text-xs font-medium text-slate-500">
            <span className="text-blue-700">Identify</span>
            <span>Evidence</span>
            <span>Assessment</span>
            <span>Review</span>
          </div>
        </div>

        {/* Method selection */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Scanner */}
          <button
            type="button"
            onClick={() => setMethod("scan")}
            className={`rounded-2xl border-2 bg-white p-7 text-left transition ${
              method === "scan"
                ? "border-blue-700 shadow-md"
                : "border-slate-200 hover:border-blue-300"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-3xl">
                📷
              </div>

              {method === "scan" && (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                  Selected
                </span>
              )}
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              Scan Product
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Use the device camera to scan a barcode or QR code printed on
              the product package.
            </p>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Scanner
              </p>

              <p className="mt-1 text-sm font-medium text-slate-700">
                Camera access will be requested when scanning begins.
              </p>
            </div>
          </button>

          {/* Manual */}
          <button
            type="button"
            onClick={() => {
              setMethod("manual");
              stopScanner();
            }}
            className={`rounded-2xl border-2 bg-white p-7 text-left transition ${
              method === "manual"
                ? "border-blue-700 shadow-md"
                : "border-slate-200 hover:border-blue-300"
            }`}
          >
            <div className="flex items-start justify-between">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-slate-100 text-3xl">
                ⌨️
              </div>

              {method === "manual" && (
                <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold text-blue-800">
                  Selected
                </span>
              )}
            </div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              Enter Manually
            </h3>

            <p className="mt-2 text-sm leading-6 text-slate-500">
              Continue without a barcode and enter the available product
              information manually.
            </p>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                Manual Entry
              </p>

              <p className="mt-1 text-sm font-medium text-slate-700">
                Useful when a barcode is missing or cannot be read.
              </p>
            </div>
          </button>
        </div>

        {/* Scanner */}
        {method === "scan" && (
          <section className="mt-8 rounded-2xl border border-blue-200 bg-white p-6 shadow-sm">
            <div className="mb-5">
              <h3 className="text-lg font-bold text-slate-900">
                Product Scanner
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Position the barcode inside the scanning area.
              </p>
            </div>

            {/* Camera area */}
            <div className="relative overflow-hidden rounded-xl bg-slate-950">
              {!scannerActive && !scannedCode && (
                <div className="flex min-h-[280px] flex-col items-center justify-center px-5 text-center">
                  <div className="mb-4 text-5xl">📷</div>

                  <p className="text-sm font-medium text-white">
                    Camera scanner ready
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Click "Start Camera Scanner" to open your camera.
                  </p>
                </div>
              )}

              {/* Real camera scanner */}
              <div
                id="reader"
                className={scannerActive ? "min-h-[300px] w-full" : "hidden"}
              />

              {/* Scanner active message */}
              {scannerActive && (
                <div className="absolute bottom-3 left-0 right-0 z-10 text-center">
                  <span className="rounded-full bg-black/70 px-4 py-2 text-xs font-medium text-white">
                    🔴 Scanning... Place barcode inside the box
                  </span>
                </div>
              )}

              {/* Scanned result */}
              {scannedCode && (
                <div className="flex min-h-[280px] flex-col items-center justify-center px-5 text-center">
                  <div className="mb-4 text-5xl">✅</div>

                  <p className="text-sm font-semibold text-green-400">
                    Barcode Scanned Successfully
                  </p>

                  <div className="mt-4 w-full max-w-md rounded-lg bg-white p-4">
                    <p className="text-xs font-semibold uppercase text-slate-500">
                      Barcode / QR Code
                    </p>

                    <p className="mt-2 break-all text-lg font-bold text-slate-900">
                      {scannedCode}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Buttons */}
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              {!scannerActive ? (
                <button
                  type="button"
                  onClick={startScanner}
                  className="flex-1 rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white transition hover:bg-blue-800"
                >
                  📷 Start Camera Scanner
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopScanner}
                  className="flex-1 rounded-lg bg-red-600 px-5 py-3 font-semibold text-white transition hover:bg-red-700"
                >
                  ⏹ Stop Scanner
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMethod("manual");
                  stopScanner();
                }}
                className="rounded-lg border border-slate-300 px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50"
              >
                Enter Barcode
              </button>
            </div>

            {/* Continue with scanned barcode */}
            {scannedCode && (
              <button
                type="button"
                onClick={() => {
                  window.location.href = `/product?barcode=${encodeURIComponent(
                    scannedCode
                  )}`;
                }}
                className="mt-4 w-full rounded-lg bg-green-600 px-5 py-3 font-semibold text-white transition hover:bg-green-700"
              >
                Continue with Barcode →
              </button>
            )}
            <button
  type="button"
  onClick={() => {
    window.location.href = "/product?barcode=8901234567890";
  }}
  className="mt-4 w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
>
  🧪 Test Product Page
</button>
          </section>
        )}

        {/* Manual form */}
        {method === "manual" && (
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900">
              Product Information
            </h3>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Product Name
                </label>

                <input
                  type="text"
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Brand
                </label>

                <input
                  type="text"
                  placeholder="Enter brand"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Barcode / GTIN
                </label>

                <input
                  type="text"
                  placeholder="Enter barcode if available"
                  className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Product Category
                </label>

                <select className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100">
                  <option>Select category</option>
                  <option>Food & Grocery</option>
                  <option>Beverages</option>
                  <option>Household Products</option>
                  <option>Personal Care</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Continue to Evidence →
            </button>
          </section>
        )}

        {/* Notice */}
        <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5">
          <div className="flex gap-3">
            <span className="text-xl">ℹ️</span>

            <div>
              <h3 className="font-semibold text-amber-900">
                Inspection Evidence
              </h3>

              <p className="mt-1 text-sm leading-6 text-amber-800">
                Product identification is only the first step. The inspection
                will require package images and officer verification before
                any preliminary compliance assessment is produced.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}