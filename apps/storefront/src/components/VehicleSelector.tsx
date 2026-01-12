import { useState, useEffect } from 'react';
import { Vehicle } from '@evolveshopify/shared';

interface VehicleSelectorProps {
  onVehicleSelect: (vehicle: Vehicle | null) => void;
  apiUrl: string;
}

export default function VehicleSelector({ onVehicleSelect, apiUrl }: VehicleSelectorProps) {
  const [years, setYears] = useState<number[]>([]);
  const [makes, setMakes] = useState<{ id: number; name: string }[]>([]);
  const [models, setModels] = useState<{ id: number; name: string }[]>([]);

  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [selectedMake, setSelectedMake] = useState<{ id: number; name: string } | null>(null);
  const [selectedModel, setSelectedModel] = useState<{ id: number; name: string } | null>(null);

  // Fetch years on mount
  useEffect(() => {
    fetch(`${apiUrl}/api/v1/vehicles/years`)
      .then(res => res.json())
      .then(data => setYears(data.data))
      .catch(err => console.error('Failed to fetch years:', err));
  }, [apiUrl]);

  // Fetch makes when year changes
  useEffect(() => {
    if (selectedYear) {
      fetch(`${apiUrl}/api/v1/vehicles/makes?year=${selectedYear}`)
        .then(res => res.json())
        .then(data => setMakes(data.data))
        .catch(err => console.error('Failed to fetch makes:', err));
    } else {
      setMakes([]);
    }
    setSelectedMake(null);
    setSelectedModel(null);
  }, [selectedYear, apiUrl]);

  // Fetch models when make changes
  useEffect(() => {
    if (selectedYear && selectedMake) {
      fetch(`${apiUrl}/api/v1/vehicles/models?year=${selectedYear}&makeId=${selectedMake.id}`)
        .then(res => res.json())
        .then(data => setModels(data.data))
        .catch(err => console.error('Failed to fetch models:', err));
    } else {
      setModels([]);
    }
    setSelectedModel(null);
  }, [selectedYear, selectedMake, apiUrl]);

  // Notify parent when selection is complete
  useEffect(() => {
    if (selectedYear && selectedMake && selectedModel) {
      const vehicle: Vehicle = {
        id: `${selectedYear}-${selectedMake.id}-${selectedModel.id}`,
        year: selectedYear,
        make: selectedMake.name,
        model: selectedModel.name
      };
      onVehicleSelect(vehicle);
    } else {
      onVehicleSelect(null);
    }
  }, [selectedYear, selectedMake, selectedModel, onVehicleSelect]);

  return (
    <div className="vehicle-selector">
      <div className="vehicle-selector__header">
        <h3>Select Your Vehicle</h3>
      </div>

      <div className="vehicle-selector__form">
        <div className="vehicle-selector__field">
          <label htmlFor="year">Year</label>
          <select
            id="year"
            value={selectedYear || ''}
            onChange={(e) => setSelectedYear(e.target.value ? parseInt(e.target.value) : null)}
          >
            <option value="">Select Year</option>
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="vehicle-selector__field">
          <label htmlFor="make">Make</label>
          <select
            id="make"
            value={selectedMake?.id || ''}
            onChange={(e) => {
              const make = makes.find(m => m.id === parseInt(e.target.value));
              setSelectedMake(make || null);
            }}
            disabled={!selectedYear}
          >
            <option value="">Select Make</option>
            {makes.map(make => (
              <option key={make.id} value={make.id}>{make.name}</option>
            ))}
          </select>
        </div>

        <div className="vehicle-selector__field">
          <label htmlFor="model">Model</label>
          <select
            id="model"
            value={selectedModel?.id || ''}
            onChange={(e) => {
              const model = models.find(m => m.id === parseInt(e.target.value));
              setSelectedModel(model || null);
            }}
            disabled={!selectedMake}
          >
            <option value="">Select Model</option>
            {models.map(model => (
              <option key={model.id} value={model.id}>{model.name}</option>
            ))}
          </select>
        </div>
      </div>

      {selectedYear && selectedMake && selectedModel && (
        <div className="vehicle-selector__summary">
          Selected: {selectedYear} {selectedMake.name} {selectedModel.name}
        </div>
      )}
    </div>
  );
}
