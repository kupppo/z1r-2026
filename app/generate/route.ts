
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

function rollSeed(): bigint {
  const max = BigInt(9000000000000000000);
  const randomBytes = crypto.getRandomValues(new Uint8Array(8));
  let seed = BigInt(0);
  for (const byte of randomBytes) {
    seed = (seed << BigInt(8)) + BigInt(byte);
  }
  return seed % max;
}

export async function GET(request: Request) {
  const { origin } = new URL(request.url);
  const seed = rollSeed();
  const url = new URL(seed.toString(), origin);
  const message = `The race seed is: ${seed}`;

  return NextResponse.json({ hash: seed.toString(), message, url: url.toString() });
}
