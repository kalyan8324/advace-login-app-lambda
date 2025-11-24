import { APIGatewayProxyHandler } from 'aws-lambda';
import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { generateAccessToken, generateRefreshToken, verifyPassword } from '../utils/auth';
import { docClient } from '../utils/dynamodb';
import * as crypto from 'crypto';

const TABLE_NAME = process.env.LOGIN_TABLE || 'LoginRecords';

export const handler: APIGatewayProxyHandler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Credentials': true,
    'Content-Type': 'application/json',
  };

  try {
    if (!event.body) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ message: 'Missing request body' }),
      };
    }

    const { email, password } = JSON.parse(event.body);

    // Mock user database check
    if (email === 'user@example.com' && verifyPassword(password, 'password123')) {
      const userId = 'user-123';
      const accessToken = generateAccessToken(userId);
      const refreshToken = generateRefreshToken(userId);
      const loginId = crypto.randomUUID();

      // Save login record to DynamoDB
      try {
        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: {
            PK: `USER#${userId}`,
            SK: `LOGIN#${new Date().toISOString()}`,
            LoginId: loginId,
            Email: email,
            Timestamp: new Date().toISOString(),
            Status: 'SUCCESS',
            UserAgent: event.headers['User-Agent'] || 'Unknown'
          }
        }));
        console.log(`Login record saved for user ${userId}`);
      } catch (dbError) {
        console.error('Failed to save login record:', dbError);
      }

      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({ 
          accessToken, 
          refreshToken,
          user: { id: userId, email } 
        }),
      };
    }

    return {
      statusCode: 401,
      headers,
      body: JSON.stringify({ message: 'Invalid credentials' }),
    };
  } catch (error) {
    console.error('Loginemail error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};

