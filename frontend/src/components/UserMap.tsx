import { MapContainer, TileLayer, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

interface LocationData {
  country: string;
  lat: number;
  lng: number;
  count: number;
}

export const UserMap = ({ data }: { data: LocationData[] }) => {
  return (
    <div className="glass-card" style={{ padding: '1.5rem', height: '100%', minHeight: '400px' }}>
      <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', fontWeight: 600 }}>Global User Distribution</h3>
      <div style={{ height: '320px', borderRadius: '12px', overflow: 'hidden' }}>
        <MapContainer 
          {...({ center: [20, 0], zoom: 2 } as any)} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            {...({
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
              url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            } as any)}
          />
          {data.map((loc, idx) => (
            <CircleMarker 
              key={idx} 
              {...({ center: [loc.lat, loc.lng], radius: Math.log(loc.count) * 3 } as any)}
              pathOptions={{ color: '#4f46e5', fillColor: '#4f46e5', fillOpacity: 0.6 }}
            >
              <Popup>
                <div style={{ textAlign: 'center' }}>
                  <strong>{loc.country}</strong><br />
                  {loc.count} Users
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
