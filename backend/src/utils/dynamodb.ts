import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

// Initialize the DynamoDB Client
// Region should ideally come from environment variables
const client = new DynamoDBClient({ 
  region: process.env.AWS_REGION || "us-east-1" 
});

// Create the Document Client for easier JavaScript object interaction
const docClient = DynamoDBDocumentClient.from(client, {
  marshallOptions: {
    removeUndefinedValues: true, // Clean up undefined values
  },
});

export { docClient };
