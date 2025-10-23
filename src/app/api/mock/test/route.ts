import { NextResponse } from 'next/server';

export async function GET() {
  // Mock data response that matches the expected structure
  const mockData = {
    code: 200,
    message: 'Mock data retrieved successfully',
    data: [
      { id: 1, name: 'Item 1', value: 100 },
      { id: 2, name: 'Item 2', value: 200 },
      { id: 3, name: 'Item 3', value: 300 },
    ],
  };

  return NextResponse.json(mockData);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const mockData = {
      code: 200,
      message: 'Mock POST request successful',
      data: {
        received: body,
        timestamp: new Date().toISOString(),
      },
    };

    return NextResponse.json(mockData);
  } catch (error) {
    return NextResponse.json(
      {
        code: 500,
        message: error,
        data: null,
      },
      { status: 500 }
    );
  }
}
