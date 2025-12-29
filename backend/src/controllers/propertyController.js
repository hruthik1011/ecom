import cloudinary from "../config/cloudinary.js";
import Property from "../models/Property.js";

const uploadToCloudinary = (buffer, options = {}) =>
  new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(options, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
    stream.end(buffer);
  });

// POST /api/properties  (multipart/form-data)
export async function createProperty(req, res) {
  const files = req.files || [];

  const uploads = await Promise.all(
    files.map((f) =>
      uploadToCloudinary(f.buffer, {
        folder: "terraestate/properties",
        resource_type: "image"
      })
    )
  );

  const images = uploads.map((u) => ({ url: u.secure_url, publicId: u.public_id }));

  // features: accept either JSON string or comma-separated
  let features = req.body.features;
  if (typeof features === "string") {
    try {
      features = JSON.parse(features);
    } catch {
      features = features.split(",").map((s) => s.trim()).filter(Boolean);
    }
  }

  const property = await Property.create({
    type: req.body.type,
    title: req.body.title,
    location: req.body.location,
    price: Number(req.body.price),
    beds: req.body.beds ? Number(req.body.beds) : undefined,
    baths: req.body.baths ? Number(req.body.baths) : undefined,
    sqft: Number(req.body.sqft),
    description: req.body.description,
    features: Array.isArray(features) ? features : [],
    images
  });

  res.status(201).json(property);
}

// GET /api/properties
export async function listProperties(req, res) {
  const properties = await Property.find().sort({ createdAt: -1 });
  res.json(properties);
}

// GET /api/properties/:id
export async function getProperty(req, res) {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });
  res.json(property);
}

// DELETE /api/properties/:id (optional)
export async function deleteProperty(req, res) {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ message: "Property not found" });

  // remove from cloudinary
  await Promise.all(
    (property.images || []).map((img) => cloudinary.uploader.destroy(img.publicId))
  );

  await property.deleteOne();
  res.json({ message: "Deleted" });
}
