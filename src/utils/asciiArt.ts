export function getAsciiArt(weatherCode: number): string {
  if (weatherCode === 0) return SUN;
  if (weatherCode <= 3) return CLOUDY;
  if (weatherCode <= 48) return FOG;
  if (weatherCode <= 57) return DRIZZLE;
  if (weatherCode <= 67) return RAIN;
  if (weatherCode <= 77) return SNOW;
  if (weatherCode <= 82) return RAIN_SHOWERS;
  if (weatherCode <= 86) return SNOW_SHOWERS;
  return THUNDERSTORM;
}

export function getConditionLabel(code: number): string {
  if (code === 0) return 'Clear Sky';
  if (code <= 3) return 'Cloudy';
  if (code <= 48) return 'Fog';
  if (code <= 57) return 'Drizzle';
  if (code <= 67) return 'Rain';
  if (code <= 77) return 'Snow';
  if (code <= 82) return 'Rain Showers';
  if (code <= 86) return 'Snow Showers';
  return 'Thunderstorm';
}

const SUN = `
    \\   /
     .-.
  -- (   ) --
     \`-'
    /   \\
`;

const CLOUDY = `
    .-.
  (   )   .-.
   \`-'  (   )
  .-.
 (   )
  \`-'
`;

const FOG = `
  ---
 ----
  ---
 ----
  ---
`;

const DRIZZLE = `
    .-.
  (   )
   \`-'
  /   \\
 .     .
  \\ /
`;

const RAIN = `
    .-.
  (   )
   \`-'
  /   \\
 /     \\
/  \\  /
`;

const SNOW = `
    .-.
  (   )
   \`-'
  ,' ',
 '  *  '
  '*.*'
`;

const RAIN_SHOWERS = `
  .-.-.
 (     )
  \`-.-'
  /   \\
 /     \\
/  \\  /
`;

const SNOW_SHOWERS = `
  .-.-.
 (     )
  \`-.-'
  ,' ',
 '  *  '
  '*.*'
`;

const THUNDERSTORM = `
    .-.
  (   )
   \`-'
  /   \\
 / \\ / \\
/  \\/  \\
  // \\\\
`;
