import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  if (!process.env.NEXT_PUBLIC_READY_PLAYER_ME_API_KEY || !process.env.READY_PLAYER_ME_SUBDOMAIN) {
    return NextResponse.json({ error: 'Server is not configured for Ready Player Me.' }, { status: 500 });
  }

  try {
    const requestFormData = await request.formData();
    const file = requestFormData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded.' }, { status: 400 });
    }

    const rpmApiUrl = 'https://api.readyplayer.me/v2/avatars';

    // Convert file to base64
    const buffer = Buffer.from(await file.arrayBuffer());
    const base64Image = `data:${file.type};base64,${buffer.toString('base64')}`;

    const payload = {
      data: {
        partner: process.env.READY_PLAYER_ME_SUBDOMAIN,
        bodyType: 'fullbody',
        gender: 'masculine', // Default to masculine, RPM will detect from image
        base64Image: base64Image,
      },
    };

    try {
      const response = await fetch(rpmApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_READY_PLAYER_ME_API_KEY}`,
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const responseText = await response.text();
        let errorData;
        try {
          errorData = JSON.parse(responseText);
        } catch (e) {
          console.error('Failed to parse RPM error response as JSON:', responseText);
          errorData = { error: 'Failed to parse RPM error response.', raw: responseText };
        }
        
        console.error('Ready Player Me API Error:', errorData);
        const message = errorData.detail || errorData.error || `Ready Player Me API request failed with status ${response.status}.`;
        return NextResponse.json({ error: message }, { status: response.status });
      }

      const data = await response.json();
      return NextResponse.json(data);
    } catch (networkError) {
      console.error('Network error connecting to Ready Player Me:', networkError);
      return NextResponse.json({ error: 'Service Unavailable: Could not connect to the avatar generation service.' }, { status: 503 });
    }

    
  } catch (error) {
    console.error('Error processing file upload:', error);
    return NextResponse.json({ error: 'Error processing file upload.' }, { status: 500 });
  }
}
