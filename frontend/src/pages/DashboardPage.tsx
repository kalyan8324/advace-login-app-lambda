import React, { useEffect, useState } from 'react';
import { AdvancedDashboard } from '../components/AdvancedDashboard';

interface DashboardData {
  activeUsers: number;
  totalLogins: number;
  performance: Array<{ day: string; logins: number; signups: number }>;
  recentActivity: Array<{ id: number; user: string; action: string; time: string }>;
  userLocations?: Array<{ country: string; lat: number; lng: number; count: number }>;
}

interface DashboardPageProps {
  onLogout: () => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onLogout }) => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  const handleLogout = async () => {
    try {
      const userId = 'user_kalyan'; // In real app, decode from token
      await fetch('http://localhost:3000/auth/logout', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });
    } catch (error) {
      console.error('Logout failed', error);
    } finally {
      onLogout();
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('http://localhost:3000/dashboard');
        const result = await response.json();
        console.log('Dashboard Data:', result);
        
        if (response.ok) {
          setData(result);
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading || !data) {
    return (
      <div style={{ 
        height: '100vh', 
        width: '100vw', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f9fafb',
        color: '#6b7280'
      }}>
        Loading dashboard...
      </div>
    );
  }

  return <AdvancedDashboard data={data} onLogout={handleLogout} />;
};
