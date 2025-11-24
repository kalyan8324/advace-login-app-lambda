import { useState } from 'react';
import { 
  LayoutDashboard, 
  Activity, 
  Settings, 
  LogOut, 
  Users, 
  TrendingUp 
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { Button } from '../components/Button';
import { UserMap } from './UserMap';

// --- Types ---
interface DashboardData {
  activeUsers: number;
  totalLogins: number;
  performance: Array<{ day: string; logins: number; signups: number }>;
  recentActivity: Array<{ id: number; user: string; action: string; time: string }>;
  userLocations?: Array<{ country: string; lat: number; lng: number; count: number }>;
}

// --- Components ---

const SidebarItem = ({ icon: Icon, label, active, onClick }: any) => (
  <div 
    onClick={onClick}
    style={{
      display: 'flex',
      alignItems: 'center',
      padding: '0.75rem 1rem',
      cursor: 'pointer',
      borderRadius: '8px',
      marginBottom: '0.5rem',
      background: active ? 'rgba(79, 70, 229, 0.1)' : 'transparent',
      color: active ? '#4f46e5' : '#6b7280',
      fontWeight: active ? 600 : 500,
      transition: 'all 0.2s'
    }}
  >
    <Icon size={20} style={{ marginRight: '0.75rem' }} />
    {label}
  </div>
);

const StatCard = ({ label, value, icon: Icon, color }: any) => (
  <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center' }}>
    <div style={{ 
      padding: '1rem', 
      borderRadius: '12px', 
      background: `${color}20`, 
      color: color,
      marginRight: '1rem'
    }}>
      <Icon size={24} />
    </div>
    <div>
      <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{label}</div>
      <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#111827' }}>{value}</div>
    </div>
  </div>
);

const PerformanceView = ({ data }: { data: DashboardData['performance'] }) => (
  <div className="glass-card" style={{ padding: '1.5rem', height: '100%' }}>
    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>System Performance</h3>
    <div style={{ height: '350px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis dataKey="day" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip 
            contentStyle={{ background: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
          />
          <Line type="monotone" dataKey="logins" stroke="#4f46e5" strokeWidth={2} dot={{ r: 4 }} />
          <Line type="monotone" dataKey="signups" stroke="#10b981" strokeWidth={2} dot={{ r: 4 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  </div>
);

const ActivityView = ({ activities }: { activities: DashboardData['recentActivity'] }) => (
  <div className="glass-card" style={{ marginTop: '1.5rem', padding: '1.5rem' }}>
    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Recent Activity</h3>
    <div>
      {activities.map((activity) => (
        <div key={activity.id} style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          padding: '1rem 0',
          borderBottom: '1px solid #f3f4f6'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div style={{ 
              width: '32px', 
              height: '32px', 
              borderRadius: '50%', 
              background: '#e0e7ff',
              color: '#4f46e5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '1rem',
              fontSize: '0.875rem',
              fontWeight: 'bold'
            }}>
              {activity.user.charAt(0)}
            </div>
            <div>
              <div style={{ fontWeight: 500, color: '#111827' }}>{activity.user}</div>
              <div style={{ fontSize: '0.875rem', color: '#6b7280' }}>{activity.action}</div>
            </div>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#9ca3af' }}>{activity.time}</div>
        </div>
      ))}
    </div>
  </div>
);

const SettingsView = () => (
  <div className="glass-card" style={{ marginTop: '1.5rem', padding: '1.5rem' }}>
    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.125rem', fontWeight: 600 }}>Settings</h3>
    <div style={{ display: 'grid', gap: '1.5rem' }}>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Display Name</label>
        <input type="text" defaultValue="Admin User" style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', border: '1px solid #e5e7eb' }} />
      </div>
      <div>
        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email Notifications</label>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" defaultChecked /> Weekly Digest
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" defaultChecked /> New Signups
          </label>
        </div>
      </div>
      <Button style={{ width: 'auto' }}>Save Changes</Button>
    </div>
  </div>
);

export const AdvancedDashboard = ({ data, onLogout }: { data: DashboardData; onLogout: () => void }) => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', background: '#f9fafb', overflow: 'hidden' }}>
      {/* Sidebar */}
      <div style={{ 
        width: '250px', 
        background: '#ffffff', 
        borderRight: '1px solid #e5e7eb',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#4f46e5', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <LayoutDashboard /> AdminPanel
        </div>
        
        <div style={{ flex: 1 }}>
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')} 
          />
          <SidebarItem 
            icon={Activity} 
            label="Activity" 
            active={activeTab === 'activity'} 
            onClick={() => setActiveTab('activity')} 
          />
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')} 
          />
        </div>

        <div 
          onClick={onLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            padding: '0.75rem 1rem',
            cursor: 'pointer',
            color: '#ef4444',
            fontWeight: 500,
            marginTop: 'auto'
          }}
        >
          <LogOut size={20} style={{ marginRight: '0.75rem' }} />
          Sign Out
        </div>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto' }}>
        <header style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: '#111827' }}>
            {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#4f46e5', fontWeight: 'bold' }}>
              A
            </div>
          </div>
        </header>

        {activeTab === 'overview' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Stats Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
              <StatCard label="Active Users" value={data.activeUsers} icon={Users} color="#4f46e5" />
              <StatCard label="Total Logins" value={data.totalLogins} icon={Activity} color="#10b981" />
              <StatCard label="Growth Rate" value="+12.5%" icon={TrendingUp} color="#f59e0b" />
            </div>
            
            {/* Charts Row */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(450px, 1fr))', gap: '1rem' }}>
              <PerformanceView data={data.performance} />
              {data.userLocations && <UserMap data={data.userLocations} />}
            </div>
          </div>
        )}

        {activeTab === 'activity' && <ActivityView activities={data.recentActivity} />}
        
        {activeTab === 'settings' && <SettingsView />}
      </div>
    </div>
  );
};
