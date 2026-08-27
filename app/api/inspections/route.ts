import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inspection from "@/models/Inspection";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const inspection = await Inspection.create({
      barcode: body.barcode || "",
      productName: body.productName || "",
      brand: body.brand || "",
      category: body.category || "",
      packSize: body.packSize || "",
      evidenceImage: body.evidenceImage || "",
      assessment: body.assessment || {},
      status: "submitted",
    });

    return NextResponse.json(
      {
        success: true,
        inspection,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Inspection creation error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to create inspection",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    await connectDB();

    const inspections = await Inspection.find()
      .sort({ createdAt: -1 })
      .limit(20);

    const totalInspections = await Inspection.countDocuments();

    const pendingReview = await Inspection.countDocuments({
      status: "pending",
    });

    const possibleViolations = await Inspection.countDocuments({
      status: "possible_violation",
    });

    const reportsGenerated = await Inspection.countDocuments({
      status: "report_generated",
    });

    return NextResponse.json({
      success: true,
      inspections,
      stats: {
        totalInspections,
        pendingReview,
        possibleViolations,
        reportsGenerated,
      },
    });
  } catch (error) {
    console.error("Inspection fetch error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to fetch inspections",
      },
      { status: 500 }
    );
  }
}