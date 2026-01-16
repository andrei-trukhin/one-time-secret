const dbName = 'one-time-secret';
const collectionName = 'secrets';

const targetDb = db.getSiblingDB(dbName);

// Create collection if it doesn't exist
if (!targetDb.getCollectionNames().includes(collectionName)) {
  targetDb.createCollection(collectionName);
}

// Define JSON Schema validation
targetDb.runCommand({
  collMod: collectionName,
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["key", "type", "encryptedSecret", "expirationDate", "createdAt", "burnAfterRead"],
      properties: {
        key: {
          bsonType: "string",
          description: "must be a string and is required"
        },
        type: {
          enum: ["plain-text", "json-object"],
          description: "can only be one of the enum values and is required"
        },
        encryptedSecret: {
          bsonType: "string",
          description: "must be a string and is required"
        },
        expirationDate: {
          bsonType: "date",
          description: "must be a date and is required"
        },
        createdAt: {
          bsonType: "date",
          description: "must be a date and is required"
        },
        burnAfterRead: {
          bsonType: "bool",
          description: "must be a boolean and is required"
        }
      }
    }
  }
});

// Create unique index on key
targetDb.getCollection(collectionName).createIndex({ "key": 1 }, { unique: true });

// Create TTL index on expirationDate
targetDb.getCollection(collectionName).createIndex({ "expirationDate": 1 }, { expireAfterSeconds: 0 });

print(`Database ${dbName} initialized with collection ${collectionName} and validation rules.`);
