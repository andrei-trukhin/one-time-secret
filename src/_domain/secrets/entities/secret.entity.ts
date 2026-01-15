export type SecretType = 'plain-text' | 'json-object';

export interface SecretProps {
  id?: string;
  key: string;
  type: SecretType;
  encryptedSecret: string;
  expirationDate: Date;
  createdAt: Date;
  burnAfterRead: boolean;
}

export class Secret {
  private constructor(private readonly props: SecretProps) {}

  public static create(props: SecretProps): Secret {
    // Basic validation could be added here
    return new Secret(props);
  }

  get id(): string {
    return this.props.id ?? '';
  }

  get key(): string {
    return this.props.key;
  }

  get type(): SecretType {
    return this.props.type;
  }

  get encryptedSecret(): string {
    return this.props.encryptedSecret;
  }

  get expirationDate(): Date {
    return this.props.expirationDate;
  }

  get createdAt(): Date {
    return this.props.createdAt;
  }

  get burnAfterRead(): boolean {
    return this.props.burnAfterRead;
  }
}
