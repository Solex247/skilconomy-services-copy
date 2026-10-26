import { NextRequest, NextResponse } from "next/server";
import { getProgrammeBySlug } from "@/lib/api/training";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const programme = await getProgrammeBySlug(slug);

  if (!programme) {
    return NextResponse.json(
      { message: "Programme not found." },
      { status: 404 }
    );
  }

  return NextResponse.json(
    { data: programme },
    {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600",
      },
    }
  );
}
