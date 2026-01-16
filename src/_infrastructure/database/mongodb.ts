import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || 'mongodb://root:password@localhost:27017/one-time-secret?authSource=admin';

if (!process.env.MONGODB_URI && process.env.NODE_ENV === 'production') {
  throw new Error('Please add your Mongo URI to .env.local');
}

abstract class MongoClientBuilder {
  protected uri: string;

  constructor(uri: string) {
    this.uri = uri;
  }

  abstract build(): Promise<MongoClient>;
}

class DevMongoClientBuilder extends MongoClientBuilder {
  async build(): Promise<MongoClient> {
    const globalWithMongo = globalThis as typeof globalThis & {
      _mongoClientPromise?: Promise<MongoClient>;
    };

    if (!globalWithMongo._mongoClientPromise) {
      const client = new MongoClient(this.uri);
      globalWithMongo._mongoClientPromise = client.connect();
    }
    return globalWithMongo._mongoClientPromise;
  }
}

class ProdMongoClientBuilder extends MongoClientBuilder {
  async build(): Promise<MongoClient> {
    const client = new MongoClient(this.uri);
    return client.connect();
  }
}

class MongoClientFactory {
  static createBuilder(env: string | undefined, uri: string): MongoClientBuilder {
    if (env === 'development') {
      return new DevMongoClientBuilder(uri);
    }
    return new ProdMongoClientBuilder(uri);
  }
}

const builder = MongoClientFactory.createBuilder(process.env.NODE_ENV, uri);
const clientPromise = builder.build();

export default clientPromise;
