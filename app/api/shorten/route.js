import { NextResponse } from 'next/server';
import { nanoid } from 'nanoid';
import db from '@/lib/db';

export async function POST(request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    try {
      new URL(url); // Basic validation
    } catch (_) {
      return NextResponse.json({ error: 'Invalid URL provided' }, { status: 400 });
    }

    const shortId = nanoid(7); // generates a 7-character string
    
    const stmt = db.prepare('INSERT INTO urls (shortId, originalUrl) VALUES (?, ?)');
    const info = stmt.run(shortId, url);

    if (info.changes > 0) {
      return NextResponse.json({
        shortId,
        originalUrl: url
      }, { status: 201 });
    } else {
      return NextResponse.json({ error: 'Failed to create short URL' }, { status: 500 });
    }
  } catch (error) {
    console.error('Error in /api/shorten:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
