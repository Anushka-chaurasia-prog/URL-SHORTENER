import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request, { params }) {
  const { shortId } = await params;

  if (!shortId) {
    return new NextResponse('Bad Request', { status: 400 });
  }

  try {
    const stmt = db.prepare('SELECT originalUrl FROM urls WHERE shortId = ?');
    const row = stmt.get(shortId);

    if (row && row.originalUrl) {
      // Update click count asynchronously or synchronously
      const updateStmt = db.prepare('UPDATE urls SET clicks = clicks + 1 WHERE shortId = ?');
      updateStmt.run(shortId);

      return NextResponse.redirect(row.originalUrl, { status: 302 });
    } else {
      return new NextResponse('URL not found', { status: 404 });
    }
  } catch (error) {
    console.error('Error redirecting:', error);
    return new NextResponse('Internal Server Error', { status: 500 });
  }
}
