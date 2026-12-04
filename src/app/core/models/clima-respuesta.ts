export interface ClimaRespuesta {
  latitude: number;
  longitude: number;
  timezone: string;

  current: {
    time: string;
    interval: number;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    weather_code: number;
  };

  current_units: {
    temperature_2m: string;
    relative_humidity_2m: string;
    apparent_temperature: string;
  };
}
