import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    // TODO: integrate with your CRM / email service
    console.log('Lead captured:', data);
    return NextResponse.json({ message: 'Lead received' }, { status: 200 });
  } catch (error) {
    console.error('Lead capture error:', error);
    return NextResponse.json({ error: 'Invalid payload' }, { status: 400 });
  }
}
