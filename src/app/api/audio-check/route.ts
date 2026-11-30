import { NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";

export async function GET() {
  const customAudioPath = path.join(
    process.cwd(),
    "public",
    "audio",
    "custom-theme.mp3"
  );
  const available = fs.existsSync(customAudioPath);
  return NextResponse.json({ available });
}
