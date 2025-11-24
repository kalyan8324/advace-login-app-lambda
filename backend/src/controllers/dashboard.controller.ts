import { Request, Response } from 'express';

export const getDashboardData = async (req: Request, res: Response) => {
  try {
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

    // Mock User Locations (Lat, Lng, Count, Country)
    const userLocations = [
      { country: 'USA', lat: 37.0902, lng: -95.7129, count: 120 },
      { country: 'India', lat: 20.5937, lng: 78.9629, count: 85 },
      { country: 'UK', lat: 55.3781, lng: -3.4360, count: 45 },
      { country: 'Germany', lat: 51.1657, lng: 10.4515, count: 30 },
      { country: 'Japan', lat: 36.2048, lng: 138.2529, count: 25 }
    ];

    res.status(200).json({ 
      activeUsers,
      totalLogins,
      performance,
      recentActivity,
      userLocations,
      message: 'Dashboard data fetched successfully' 
    });

  } catch (error) {
    console.error('Dashboard error:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};
