import { NextResponse } from "next/server";
import { PROGRAMMES_DATA } from "@/lib/api/training";

export async function GET() {
  return NextResponse.json(
    {
      data: PROGRAMMES_DATA,
      total: PROGRAMMES_DATA.length,
      intake: "January 2027",
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
      },
    }
  );
}
