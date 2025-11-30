
import mongoose from "mongoose";

const EnquirySchema = new mongoose.Schema({
  name: String,
  mobile: String,
  email: String,
  message: String,
  propertyId: { type: mongoose.Schema.Types.ObjectId, ref: "Property", default: null }
}, { timestamps: true });

export default mongoose.models.Enquiry || mongoose.model("Enquiry", EnquirySchema);
