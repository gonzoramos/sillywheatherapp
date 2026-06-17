import { useEffect, useReducer } from 'react';
import { Card, Group, Stack, Switch, Text, Title } from '@mantine/core';
import { getForecast } from '../api/weather';
import { getAsciiArt, getConditionLabel } from '../utils/asciiArt';
import type { Location, Unit, WeatherData } from '../types';

type State =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: WeatherData };

type Action =
  | { type: 'loading' }
  | { type: 'error'; message: string }
  | { type: 'success'; data: WeatherData };

function reducer(_state: State, action: Action): State {
  switch (action.type) {
    case 'loading': return { status: 'loading' };
    case 'error': return { status: 'error', message: action.message };
    case 'success': return { status: 'success', data: action.data };
  }
}

interface WeatherCardProps {
  location: Location;
  unit: Unit;
  onUnitChange: (unit: Unit) => void;
}

export function WeatherCard({ location, unit, onUnitChange }: WeatherCardProps) {
  const [state, dispatch] = useReducer(reducer, { status: 'loading' });

  useEffect(() => {
    let cancelled = false;
    dispatch({ type: 'loading' });

    getForecast(location.latitude, location.longitude, unit)
      .then((data) => {
        if (!cancelled) dispatch({ type: 'success', data });
      })
      .catch(() => {
        if (!cancelled) dispatch({ type: 'error', message: 'Failed to load weather data' });
      });

    return () => { cancelled = true; };
  }, [location, unit]);

  if (state.status === 'loading') {
    return (
      <Card shadow="sm" padding="lg" radius="md" withBorder mt="md">
        <Text ta="center">Loading...</Text>
      </Card>
    );
  }

  if (state.status === 'error') {
    return (
      <Card shadow="sm" padding="lg" radius="md" withBorder mt="md">
        <Text c="red" ta="center">{state.message}</Text>
      </Card>
    );
  }

  const weather = state.data;

  const tempSymbol = unit === 'celsius' ? '°C' : '°F';
  const speedUnit = unit === 'celsius' ? 'km/h' : 'mph';
  const art = getAsciiArt(weather.current.weatherCode);
  const condition = getConditionLabel(weather.current.weatherCode);

  const locationLabel = location.admin1
    ? `${location.name}, ${location.admin1}, ${location.country}`
    : `${location.name}, ${location.country}`;

  return (
    <Card shadow="sm" padding="lg" radius="md" withBorder mt="md">
      <Stack gap="sm">
        <Group justify="space-between" align="center">
          <Title order={3}>{locationLabel}</Title>
          <Switch
            label={`°C / °F`}
            checked={unit === 'fahrenheit'}
            onChange={(e) => onUnitChange(e.currentTarget.checked ? 'fahrenheit' : 'celsius')}
          />
        </Group>

        <pre style={{
          fontSize: 14,
          lineHeight: 1.2,
          textAlign: 'center',
          margin: 0,
          padding: 8,
          background: 'var(--mantine-color-gray-0)',
          borderRadius: 8,
          fontFamily: 'monospace',
        }}>
          {art}
        </pre>

        <Text ta="center" size="xl" fw={700}>
          {weather.current.temp}{tempSymbol}
        </Text>
        <Text ta="center" size="sm" c="dimmed">
          {condition}
        </Text>
        <Text ta="center" size="sm">
          Feels like {weather.current.feelsLike}{tempSymbol}
        </Text>

        <Group grow mt="xs">
          <Stack gap={0} align="center">
            <Text size="xs" c="dimmed">High</Text>
            <Text fw={500}>{weather.daily.tempMax}{tempSymbol}</Text>
          </Stack>
          <Stack gap={0} align="center">
            <Text size="xs" c="dimmed">Low</Text>
            <Text fw={500}>{weather.daily.tempMin}{tempSymbol}</Text>
          </Stack>
          <Stack gap={0} align="center">
            <Text size="xs" c="dimmed">Wind</Text>
            <Text fw={500}>{weather.current.windSpeed} {speedUnit}</Text>
          </Stack>
          <Stack gap={0} align="center">
            <Text size="xs" c="dimmed">Humidity</Text>
            <Text fw={500}>{weather.current.humidity}%</Text>
          </Stack>
          <Stack gap={0} align="center">
            <Text size="xs" c="dimmed">Precip</Text>
            <Text fw={500}>{weather.daily.precip} mm</Text>
          </Stack>
        </Group>
      </Stack>
    </Card>
  );
}
