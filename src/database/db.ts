import { MongoClient, ServerApiVersion, Db } from "mongodb";

// Cache for serverless environments
let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;
let connectionPromise: Promise<{ client: MongoClient; db: Db }> | null = null;

const clientPromise = async (): Promise<{ client: MongoClient; db: Db }> => {
  // 1. If we have a cached connection, reuse it
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  // 2. If a connection attempt is already in progress, wait for it
  if (connectionPromise) {
    return connectionPromise;
  }

  // Define the connection promise
  connectionPromise = (async () => {
    try {
      const dbUser = process.env.DB_USER;
      const dbPass = process.env.DB_PASSWORD;
      const mongoUri = process.env.MONGODB_URI;

      let uri = "";

      if (mongoUri) {
        uri = mongoUri;
      } else if (dbUser && dbPass) {
        // Encode user/pass if they aren't already (simple check to avoid double encoding)
        const encodedUser = dbUser.includes("%")
          ? dbUser
          : encodeURIComponent(dbUser);
        const encodedPass = dbPass.includes("%")
          ? dbPass
          : encodeURIComponent(dbPass);

        uri = `mongodb+srv://${encodedUser}:${encodedPass}@project-eid.qjuzikj.mongodb.net/project-eid?retryWrites=true&w=majority&appName=project-eid`;
      } else {
        throw new Error(
          "Missing MongoDB credentials (DB_USER/DB_PASSWORD or MONGODB_URI) in environment variables.",
        );
      }

      console.log("Connecting to MongoDB...");
      const client = new MongoClient(uri, {
        serverApi: {
          version: ServerApiVersion.v1,
          strict: true,
          deprecationErrors: true,
        },
        connectTimeoutMS: 10000, // Timeout after 10s
        socketTimeoutMS: 45000,
      });

      await client.connect();
      const db = client.db("project-eid");

      cachedClient = client;
      cachedDb = db;

      console.log("Successfully connected to MongoDB");
      return { client, db };
    } catch (err) {
      connectionPromise = null; // Clear promise so it can be retried
      console.error("MongoDB Connection Error Detail:", err);
      throw err;
    }
  })();

  return connectionPromise;
};

export default clientPromise;
