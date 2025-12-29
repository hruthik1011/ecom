import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["house", "land"], required: true },
    title: { type: String, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    beds: { type: Number },
    baths: { type: Number },
    sqft: { type: Number, required: true },
    description: { type: String },
    features: [{ type: String }],

    images: [
      {
        url: { type: String, required: true },
        publicId: { type: String, required: true }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);
