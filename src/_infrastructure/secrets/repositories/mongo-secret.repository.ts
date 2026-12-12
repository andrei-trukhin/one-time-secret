import { MongoClient, Collection, ObjectId, WithId } from 'mongodb';
import { Secret, SecretRepository, SecretType } from '@/_domain/secrets';
import { SecretAlreadyExistsError } from '@/_domain/errors';

export interface SecretDocument {
  _id?: ObjectId;
  key: string;
  type: SecretType;
  encryptedSecret: string;
  expirationDate: Date;
  createdAt: Date;
  burnAfterRead: boolean;
}

export class MongoSecretRepository implements SecretRepository {
  private readonly dbName = 'one-time-secret';
  private readonly collectionName = 'secrets';

  constructor(private readonly clientPromise: Promise<MongoClient>) {
    console.info('MongoSecretRepository initialized');
  }

  private async getCollection(): Promise<Collection<SecretDocument>> {
    const client = await this.clientPromise;
    return client.db(this.dbName).collection<SecretDocument>(this.collectionName);
  }

  async save(secret: Secret): Promise<Secret> {
    const collection = await this.getCollection();

    const data: Omit<SecretDocument, '_id'> = {
      key: secret.key,
      type: secret.type,
      encryptedSecret: secret.encryptedSecret,
      expirationDate: secret.expirationDate,
      createdAt: secret.createdAt,
      burnAfterRead: secret.burnAfterRead,
    };

    try {
      const result = await collection.insertOne(data as SecretDocument);
      return Secret.create({
        ...data,
        id: result.insertedId.toString(),
      });
    } catch (error: unknown) {
      if (error && typeof error === 'object' && 'code' in error && error.code === 11000) {
        throw new SecretAlreadyExistsError(secret.key);
      }
      throw error;
    }
  }

  async findById(id: string): Promise<Secret | null> {
    const collection = await this.getCollection();
    try {
      const doc = await collection.findOne({ _id: new ObjectId(id) });
      if (!doc) return null;
      return this.mapToEntity(doc);
    } catch (error) {
      console.error('Failed to find secret by ID:', error);
      return null;
    }
  }

  async findByKey(key: string): Promise<Secret | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOne({ key });
    if (!doc) return null;
    return this.mapToEntity(doc);
  }

  async findByKeyAndDelete(key: string): Promise<Secret | null> {
    const collection = await this.getCollection();
    const doc = await collection.findOneAndDelete({ key, burnAfterRead: true });
    if (!doc) return null;
    return this.mapToEntity(doc);
  }

  async delete(id: string): Promise<void> {
    const collection = await this.getCollection();
    try {
      await collection.deleteOne({ _id: new ObjectId(id) });
    } catch (error) {
      console.error('Failed to delete secret by ID:', error);
    }
  }

  private mapToEntity(doc: WithId<SecretDocument>): Secret {
    return Secret.create({
      id: doc._id.toString(),
      key: doc.key,
      type: doc.type,
      encryptedSecret: doc.encryptedSecret,
      expirationDate: doc.expirationDate,
      createdAt: doc.createdAt,
      burnAfterRead: doc.burnAfterRead,
    });
  }
}
