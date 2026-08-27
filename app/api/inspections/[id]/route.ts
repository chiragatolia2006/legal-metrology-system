import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Inspection from "@/models/Inspection";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const inspection = await Inspection.findById(id).lean();

    if (!inspection) {
      return NextResponse.json(
        {
          success: false,
          message: "Inspection not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      inspection,
    });
  } catch (error) {
    console.error("Get inspection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to load inspection",
      },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const body = await request.json();

    const inspection = await Inspection.findByIdAndUpdate(
      id,
      {
        productName: body.productName,
        brand: body.brand,
        barcode: body.barcode,
        category: body.category,
        packSize: body.packSize,
      },
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!inspection) {
      return NextResponse.json(
        {
          success: false,
          message: "Inspection not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      inspection,
    });
  } catch (error) {
    console.error("Update inspection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to update inspection",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();

    const { id } = await params;

    const inspection = await Inspection.findByIdAndDelete(id);

    if (!inspection) {
      return NextResponse.json(
        {
          success: false,
          message: "Inspection not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Inspection deleted successfully",
    });
  } catch (error) {
    console.error("Delete inspection error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Failed to delete inspection",
      },
      { status: 500 }
    );
  }
}