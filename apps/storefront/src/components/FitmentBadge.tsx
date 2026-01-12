import { useState, useEffect } from 'react';
import { Vehicle } from '@evolveshopify/shared';

interface FitmentBadgeProps {
  productId: string;
  vehicle: Vehicle | null;
  apiUrl: string;
}

export default function FitmentBadge({ productId, vehicle, apiUrl }: FitmentBadgeProps) {
  const [fits, setFits] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!vehicle) {
      setFits(null);
      return;
    }

    setLoading(true);

    fetch(`${apiUrl}/api/v1/fitments/check`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        vehicleId: vehicle.id,
        productId: productId
      })
    })
      .then(res => res.json())
      .then(data => {
        setFits(data.data.fits);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to check fitment:', err);
        setLoading(false);
      });
  }, [vehicle, productId, apiUrl]);

  if (!vehicle || loading) {
    return null;
  }

  if (fits) {
    return (
      <div className="fitment-badge fitment-badge--fits">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <path d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"/>
        </svg>
        <span>Fits Your Vehicle</span>
      </div>
    );
  }

  return (
    <div className="fitment-badge fitment-badge--no-fit">
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
      </svg>
      <span>May Not Fit Your Vehicle</span>
    </div>
  );
}
