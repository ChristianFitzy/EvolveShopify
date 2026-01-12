import { useState, useEffect } from 'react';
import { Vehicle } from '@evolveshopify/shared';

interface VehicleGarageProps {
  customerId: string;
  apiUrl: string;
  onVehicleSelect: (vehicle: Vehicle) => void;
}

export default function VehicleGarage({ customerId, apiUrl, onVehicleSelect }: VehicleGarageProps) {
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!customerId) {
      setLoading(false);
      return;
    }

    fetch(`${apiUrl}/api/v1/garage/${customerId}`)
      .then(res => res.json())
      .then(data => {
        setVehicles(data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch garage:', err);
        setLoading(false);
      });
  }, [customerId, apiUrl]);

  if (loading) {
    return <div className="vehicle-garage__loading">Loading your vehicles...</div>;
  }

  if (vehicles.length === 0) {
    return (
      <div className="vehicle-garage vehicle-garage--empty">
        <p>No vehicles in your garage yet.</p>
        <p>Select a vehicle above to start shopping.</p>
      </div>
    );
  }

  return (
    <div className="vehicle-garage">
      <h3>My Garage</h3>
      <div className="vehicle-garage__list">
        {vehicles.map(vehicle => (
          <button
            key={vehicle.id}
            className={`vehicle-garage__item ${vehicle.is_primary ? 'vehicle-garage__item--primary' : ''}`}
            onClick={() => onVehicleSelect({
              id: vehicle.id,
              year: vehicle.year,
              make: vehicle.make,
              model: vehicle.model,
              submodel: vehicle.submodel,
              engine: vehicle.engine
            })}
          >
            <div className="vehicle-garage__item-info">
              <strong>{vehicle.year} {vehicle.make} {vehicle.model}</strong>
              {vehicle.nickname && <span className="vehicle-garage__nickname">{vehicle.nickname}</span>}
            </div>
            {vehicle.is_primary && (
              <span className="vehicle-garage__badge">Primary</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
