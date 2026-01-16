import {MongoClient, Collection, ObjectId, Db, UpdateResult, InsertOneResult, DeleteResult, MongoError} from 'mongodb';
import { MongoSecretRepository, SecretDocument } from '../mongo-secret.repository';
import { Secret } from '@/_domain/secrets';
import { SecretAlreadyExistsError } from '@/_domain/errors';

describe('MongoSecretRepository', () => {
  let repository: MongoSecretRepository;
  let mockClient: jest.Mocked<MongoClient>;
  let mockCollection: jest.Mocked<Collection<SecretDocument>>;
  let mockDb: jest.Mocked<Db>;

  beforeEach(() => {
    mockCollection = {
      insertOne: jest.fn(),
      updateOne: jest.fn(),
      findOne: jest.fn(),
      deleteOne: jest.fn(),
    } as unknown as jest.Mocked<Collection<SecretDocument>>;

    mockDb = {
      collection: jest.fn().mockReturnValue(mockCollection),
    } as unknown as jest.Mocked<Db>;

    mockClient = {
      db: jest.fn().mockReturnValue(mockDb),
    } as unknown as jest.Mocked<MongoClient>;

    const clientPromise = Promise.resolve(mockClient);
    repository = new MongoSecretRepository(clientPromise);
  });

  describe('save', () => {
    it('should insert a new secret and return it with an id', async () => {
      const secret = Secret.create({
        key: 'test-key',
        type: 'plain-text',
        encryptedSecret: 'encrypted',
        expirationDate: new Date(),
        createdAt: new Date(),
        burnAfterRead: false,
      });

      const insertedId = new ObjectId();
      mockCollection.insertOne.mockResolvedValue({ insertedId, acknowledged: true } as InsertOneResult<SecretDocument>);

      const result = await repository.save(secret);

      expect(result.id).toBe(insertedId.toString());
      expect(mockCollection.insertOne).toHaveBeenCalled();
    });

    it('should throw SecretAlreadyExistsError on duplicate key error', async () => {
        const secret = Secret.create({
            key: 'test-key',
            type: 'plain-text',
            encryptedSecret: 'encrypted',
            expirationDate: new Date(),
            createdAt: new Date(),
            burnAfterRead: false,
        });
    
        const error = new Error('Duplicate key') as unknown as MongoError & { code?: number };
        error.code = 11000;
        mockCollection.insertOne.mockRejectedValue(error);
    
        await expect(repository.save(secret)).rejects.toThrow(SecretAlreadyExistsError);
    });
  });

  describe('findById', () => {
    it('should return secret if found', async () => {
      const id = new ObjectId();
      const doc: SecretDocument & { _id: ObjectId } = {
        _id: id,
        key: 'test-key',
        type: 'plain-text',
        encryptedSecret: 'encrypted',
        expirationDate: new Date(),
        createdAt: new Date(),
        burnAfterRead: false,
      };

      mockCollection.findOne.mockResolvedValue(doc);

      const result = await repository.findById(id.toString());

      expect(result).toBeDefined();
      expect(result?.id).toBe(id.toString());
      expect(result?.key).toBe('test-key');
    });

    it('should return null if not found', async () => {
      mockCollection.findOne.mockResolvedValue(null);

      const result = await repository.findById(new ObjectId().toString());

      expect(result).toBeNull();
    });
  });

  describe('findByKey', () => {
    it('should return secret if found', async () => {
      const id = new ObjectId();
      const doc: SecretDocument & { _id: ObjectId } = {
        _id: id,
        key: 'test-key',
        type: 'plain-text',
        encryptedSecret: 'encrypted',
        expirationDate: new Date(),
        createdAt: new Date(),
        burnAfterRead: false,
      };

      mockCollection.findOne.mockResolvedValue(doc);

      const result = await repository.findByKey('test-key');

      expect(result).toBeDefined();
      expect(result?.key).toBe('test-key');
      expect(mockCollection.findOne).toHaveBeenCalledWith({ key: 'test-key' });
    });
  });

  describe('delete', () => {
    it('should call deleteOne with correct id', async () => {
      const id = new ObjectId().toString();
      mockCollection.deleteOne.mockResolvedValue({ acknowledged: true, deletedCount: 1 } as DeleteResult);

      await repository.delete(id);

      expect(mockCollection.deleteOne).toHaveBeenCalledWith({ _id: new ObjectId(id) });
    });
  });
});
