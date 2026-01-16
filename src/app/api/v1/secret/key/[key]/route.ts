import { NextResponse } from 'next/server';
import { readSecretUseCase } from '@/_domain';
import { SecretNotFoundError } from '@/_domain/errors';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ key: string }> }
) {
  try {
    const { key } = await params;

    if (!key) {
      return NextResponse.json(
        { error: 'Key is required' },
        { status: 400 }
      );
    }

    const secret = await readSecretUseCase.execute(key);

    return NextResponse.json(secret, { status: 200 });
  } catch (error) {
    if (error instanceof SecretNotFoundError) {
      return NextResponse.json(
        { error: error.message },
        { status: 404 }
      );
    }

    console.error('Failed to read secret:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
