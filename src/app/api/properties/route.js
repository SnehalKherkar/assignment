
import { connectDB } from "../../../../lib/mongodb";
import Property from "../../../../models/Property";



export async function GET(request) {
  try {
    await connectDB();
    const url = new URL(request.url);
    const params = url.searchParams;

    const filter = {};
    if (params.get("type")) filter.type = params.get("type");
    if (params.get("saleMode")) filter.saleMode = params.get("saleMode");
    if (params.get("usage")) filter.usage = params.get("usage");

    const minPrice = params.get("minPrice");
    const maxPrice = params.get("maxPrice");
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    const q = params.get("q");
    if (q) {
      const re = new RegExp(q, "i");
      filter.$or = [{ title: re }, { city: re }, { locality: re }];
    }

    const list = await Property.find(filter).lean();
    return new Response(JSON.stringify(list), { headers: { "Content-Type": "application/json" } });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}

export async function POST(request) {
  try {
    await connectDB();
    const body = await request.json();
    const created = await Property.create(body);
    return new Response(JSON.stringify(created), { status: 201 });
  } catch (err) {
    console.error(err);
    return new Response(JSON.stringify({ error: String(err) }), { status: 500 });
  }
}



