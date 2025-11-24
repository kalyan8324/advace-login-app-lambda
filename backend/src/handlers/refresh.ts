import { APIGatewayProxyHandler } from 'aws-lambda';
import { generateAccessToken, parseToken } from '../utils/auth';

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

    const { refreshToken } = JSON.parse(event.body);

    if (!refreshToken) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({ message: 'Missing refresh token' }),
      };
    }

    const payload = parseToken(refreshToken);

    if (!payload || payload.type !== 'refresh') {
      return {
        statusCode: 401,
        headers,
        body: JSON.stringify({ message: 'Invalid refresh token' }),
      };
    }

    if (payload.exp < Date.now()) {
      return {
        statusCode: 401,
        headers,
        body: JSON.stringify({ message: 'Refresh token expired' }),
      };
    }

    // Generate new access token
    const newAccessToken = generateAccessToken(payload.userId);

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ accessToken: newAccessToken }),
    };

  } catch (error) {
    console.error('Refresh error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};
