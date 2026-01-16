import { NextResponse } from 'next/server';

const VALID_CODES = [
  'LOVED-SOL',
  'CALM-SOL',
  'ALONE-SOL',
  'FIRE-SOL',
  'LOST-SOL',
];

export async function POST(req: Request) {
  const { code } = await req.json();

  if (VALID_CODES.includes(code)) {
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json(
    { error: 'Invalid code' },
    { status: 401 }
  );
}

