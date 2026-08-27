import mongoose, { Schema, models } from "mongoose";

const inspectionSchema = new Schema(
  {
    barcode: {
      type: String,
      default: "",
    },

    productName: {
      type: String,
      required: true,
    },

    brand: {
      type: String,
      default: "",
    },

    category: {
      type: String,
      default: "",
    },

    packSize: {
      type: String,
      default: "",
    },

    evidenceImage: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      default: "submitted",
    },

    assessment: {
      productName: {
        type: Boolean,
        default: false,
      },
      mrp: {
        type: Boolean,
        default: false,
      },
      netQuantity: {
        type: Boolean,
        default: false,
      },
      manufacturer: {
        type: Boolean,
        default: false,
      },
      customerCare: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    timestamps: true,
  }
);

const Inspection =
  models.Inspection ||
  mongoose.model("Inspection", inspectionSchema);

export default Inspection;