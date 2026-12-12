import { NextResponse } from 'next/server';
import { createSecretUseCase } from '@/_domain';
import { SecretAlreadyExistsError } from '@/_domain/errors';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.key || !body.type || !body.encryptedSecret) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const MAX_EXPIRATION_DAYS = 30;

    let expirationDate: Date | undefined;
    if (body.expirationDate) {
      expirationDate = new Date(body.expirationDate);
      if (Number.isNaN(expirationDate.getTime())) {
        return NextResponse.json(
          { error: 'Invalid expiration date' },
          { status: 400 }
        );
      }
      const now = new Date();
      if (expirationDate <= now) {
        return NextResponse.json(
          { error: 'Expiration date must be in the future' },
          { status: 400 }
        );
      }
      const maxExpiration = new Date(now.getTime() + MAX_EXPIRATION_DAYS * 24 * 60 * 60 * 1000);
      if (expirationDate > maxExpiration) {
        return NextResponse.json(
          { error: `Expiration date cannot exceed ${MAX_EXPIRATION_DAYS} days from now` },
          { status: 400 }
        );
      }
    }

    const secret = await createSecretUseCase.execute({
      key: body.key,
      type: body.type,
      encryptedSecret: body.encryptedSecret,
      expirationDate,
      burnAfterRead: body.burnAfterRead ?? false,
    });

    return NextResponse.json(
      {
        key: secret.key,
        type: secret.type,
        encryptedSecret: secret.encryptedSecret,
        expirationDate: secret.expirationDate,
        createdAt: secret.createdAt,
        burnAfterRead: secret.burnAfterRead,
      },
      { status: 201 }
    );
  } catch (error) {
    if (error instanceof SecretAlreadyExistsError) {
      return NextResponse.json(
        { error: error.message },
        { status: 409 }
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON' },
        { status: 400 }
      );
    }

    console.error('Failed to create secret:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
