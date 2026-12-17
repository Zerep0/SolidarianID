import mongoose from 'mongoose';

describe('MongoDB driver runtime in Jest', () => {
  it('initializes the driver metadata required by MongoDB', async () => {
    const client = new mongoose.mongo.MongoClient('mongodb://localhost:27017');

    try {
      // Regression: the driver's dynamic runtime imports failed in the Jest VM,
      // causing client metadata to be empty before a connection was attempted.
      const metadata = 'metadata' in client.options ? await client.options.metadata : undefined;
      expect(metadata).toHaveProperty('driver.name', 'nodejs');
      expect(metadata).toHaveProperty('driver.version');
    } finally {
      await client.close();
    }
  });
});
