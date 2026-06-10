import { NextRequest, NextResponse } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: { word: string } }
) {
  const word = params.word.toLowerCase().trim();

  if (!word || !/^[a-z0-9'-]+$/.test(word)) {
    return NextResponse.json({ error: "invalid_word" }, { status: 400 });
  }

  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`,
      { next: { revalidate: 86400 } }
    );

    if (res.status === 404) {
      return NextResponse.json({ error: "not_found" }, { status: 200 });
    }

    if (!res.ok) {
      return NextResponse.json({ error: "upstream_error" }, { status: 502 });
    }

    const data = await res.json();
    return NextResponse.json(data, {
      headers: {
        "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
      },
    });
  } catch {
    return NextResponse.json({ error: "network_error" }, { status: 502 });
  }
}
