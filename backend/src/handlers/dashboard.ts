import { APIGatewayProxyHandler } from 'aws-lambda';
import { ScanCommand } from "@aws-sdk/lib-dynamodb";
import { docClient } from '../utils/dynamodb';

const TABLE_NAME = process.env.LOGIN_TABLE || 'LoginRecords';

export const handler: APIGatewayProxyHandler = async (event) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Credentials': true,
    'Content-Type': 'application/json',
  };

  try {
    // In a real app, you would validate the Access Token here
    // const token = event.headers.Authorization?.split(' ')[1];
    // verifyToken(token);

    // Scan for all login records (Note: SCAN is expensive in production, use Query with GSI for scale)
    // For this demo, we'll just return a mock count or scan if small
    
    // Let's simulate a count for the demo to be fast and free
    // In reality:
    /*
    const result = await docClient.send(new ScanCommand({
      TableName: TABLE_NAME,
      Select: 'COUNT'
    }));
    const count = result.Count || 0;
    */
    
    // Mock data for display purposes
    const activeUsers = Math.floor(Math.random() * 50) + 10;
    const totalLogins = Math.floor(Math.random() * 1000) + 100;
    
    // Generate mock performance data (last 7 days)
    const performance = Array.from({ length: 7 }, (_, i) => ({
      day: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i],
      logins: Math.floor(Math.random() * 100) + 20,
      signups: Math.floor(Math.random() * 20) + 5
    }));

    // Generate mock recent activity
    const recentActivity = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      user: `User ${Math.floor(Math.random() * 1000)}`,
      action: ['Logged In', 'Updated Profile', 'Changed Password', 'Logged Out'][Math.floor(Math.random() * 4)],
      time: `${Math.floor(Math.random() * 60)} mins ago`
    }));

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ 
        activeUsers,
        totalLogins,
        performance,
        recentActivity,
        message: 'Dashboard data fetched successfully' 
      }),
    };

  } catch (error) {
    console.error('Dashboard error:', error);
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};
