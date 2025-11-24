import { Request, Response } from 'express';
import { generateAccessToken, generateRefreshToken, parseToken, verifyPassword } from '../utils/auth';
import { docClient } from '../utils/dynamodb';
import { PutCommand } from '@aws-sdk/lib-dynamodb';
import * as crypto from 'crypto';

const TABLE_NAME = process.env.LOGIN_TABLE || 'LoginRecords';

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    // Mock User Validation
    if (email === 'kalyan@gmail.com' && password === 'kalyan@123') {
      const userId = 'user_kalyan'; // Mock User ID
      
      // Generate Tokens
      const accessToken = generateAccessToken(userId);
      const refreshToken = generateRefreshToken(userId);

      // Save Login Record to DynamoDB (Graceful fallback for local dev without creds)
      try {
        const timestamp = new Date().toISOString();
        const loginRecord = {
          PK: `USER#${userId}`,
          SK: `LOGIN#${timestamp}`,
          email,
          timestamp,
          ip: req.ip,
          userAgent: req.get('User-Agent'),
          loginId: crypto.randomUUID()
        };

        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: loginRecord
        }));
      } catch (dbError) {
        console.warn('DynamoDB write failed (expected in local dev without creds):', dbError);
      }

      res.status(200).json({ 
        message: 'Login successful',
        accessToken,
        refreshToken
      });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const refresh = async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      return res.status(400).json({ message: 'Refresh token is required' });
    }

    const decoded = parseToken(refreshToken);

    if (!decoded || decoded.type !== 'refresh') {
      return res.status(401).json({ message: 'Invalid refresh token' });
    }

    // In a real app, check if token is revoked in DB

    // Generate new Access Token
    const newAccessToken = generateAccessToken(decoded.userId);

    res.status(200).json({ 
      accessToken: newAccessToken 
    });

  } catch (error) {
    console.error('Refresh error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body; // In a real app, extract from token middleware

    if (userId) {
      const timestamp = new Date().toISOString();
      const logoutRecord = {
        PK: `USER#${userId}`,
        SK: `LOGOUT#${timestamp}`,
        timestamp,
        type: 'LOGOUT',
        ip: req.ip,
        userAgent: req.get('User-Agent')
      };

      try {
        await docClient.send(new PutCommand({
          TableName: TABLE_NAME,
          Item: logoutRecord
        }));
        console.log(`User ${userId} logged out at ${timestamp}`);
      } catch (dbError) {
        console.warn('DynamoDB write failed (expected in local dev without creds):', dbError);
      }
    }

    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    console.error('Logout error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
