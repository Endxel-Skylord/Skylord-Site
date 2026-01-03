import { NextRequest, NextResponse } from "next/server";
import { orders } from "@/lib/db";
import { validateApiKey } from "@/lib/auth";


export async function GET(req: NextRequest) {
const apiKey = req.headers.get("x-api-key");
if (!validateApiKey(apiKey)) {
return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
return NextResponse.json({ orders });
}