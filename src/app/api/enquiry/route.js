
import { connectDB } from "../../../../lib/mongodb";
import Enquiry from "../../../../models/Enquiry";


export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();

    if (!body.name || !body.mobile || !body.email) {
      return new Response(JSON.stringify({ ok: false, error: "Missing required fields" }), { status: 400 });
    }

    const doc = await Enquiry.create({
      name: body.name,
      mobile: body.mobile,
      email: body.email,
      message: body.message || "",
      propertyId: body.propertyId || null
    });

    return new Response(JSON.stringify({ ok: true, enquiry: doc }), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ ok: false, error: String(err) }), { status: 500 });
  }
}
