
import mongoose from "mongoose";

const PropertySchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: String,        
  saleMode: String,    
  usage: String,     
  price: Number,
  area: Number,
  city: String,
  locality: String,
  lat: Number,
  lng: Number,
  images: [String],
  description: String
}, { timestamps: true });

export default mongoose.models.Property || mongoose.model("Property", PropertySchema);
