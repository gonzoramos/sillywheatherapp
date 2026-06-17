import { useRef, useState } from 'react';
import { Autocomplete } from '@mantine/core';
import { searchLocations } from '../api/geocoding';
import type { Location } from '../types';

interface LocationSearchProps {
  onSelect: (location: Location) => void;
}

export function LocationSearch({ onSelect }: LocationSearchProps) {
  const [value, setValue] = useState('');
  const [data, setData] = useState<string[]>([]);
  const locationsRef = useRef<Map<string, Location>>(new Map());
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  const handleChange = (val: string) => {
    setValue(val);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(async () => {
      if (!val.trim()) {
        setData([]);
        return;
      }
      const results = await searchLocations(val);
      const labels: string[] = [];
      const map = new Map<string, Location>();
      for (const loc of results) {
        const label = loc.admin1
          ? `${loc.name}, ${loc.admin1}, ${loc.country}`
          : `${loc.name}, ${loc.country}`;
        labels.push(label);
        map.set(label, loc);
      }
      locationsRef.current = map;
      setData(labels);
    }, 300);
  };

  const handleOptionSubmit = (label: string) => {
    const loc = locationsRef.current.get(label);
    if (loc) {
      onSelect(loc);
    }
  };

  return (
    <Autocomplete
      value={value}
      onChange={handleChange}
      onOptionSubmit={handleOptionSubmit}
      data={data}
      label="Location"
      placeholder="Search for a city..."
      limit={8}
    />
  );
}
