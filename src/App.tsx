import { useState } from 'react';
import { Container, Title as AppTitle } from '@mantine/core';
import { LocationSearch } from './components/LocationSearch';
import { WeatherCard } from './components/WeatherCard';
import type { Location, Unit } from './types';

export default function App() {
  const [location, setLocation] = useState<Location | null>(null);
  const [unit, setUnit] = useState<Unit>('celsius');

  return (
    <Container size="sm" py="xl">
      <AppTitle order={1} ta="center" mb="lg">
        Silly Weather
      </AppTitle>
      <LocationSearch onSelect={setLocation} />
      {location && (
        <WeatherCard
          location={location}
          unit={unit}
          onUnitChange={setUnit}
        />
      )}
    </Container>
  );
}
