export interface PwsData {
  ID: string;
  neighborhood: string;
  name: string;
  city: string;
  state: string;
  country: string;
  latitude: number;
  longitude: number;
  elevation: number;
  height: number;
  stationType: string;
  surfaceType: string;
  tzName: string;
  lastUpdateTime: string;
  startTime: string;
  softwareType: string;
  goldStar: boolean;
  isRecent: boolean;
}

export interface ObservationData {
  observations: WeatherObservation[];
}

interface WeatherObservation {
  stationID: string;
  obsTimeUtc: string;
  obsTimeLocal: string;
  neighborhood: string;
  softwareType: string;
  country: string;
  solarRadiation: number;
  lon: number;
  realtimeFrequency: number | null;
  epoch: number;
  lat: number;
  uv: number;
  winddir: number;
  humidity: number;
  qcStatus: number;
  metric: WeatherMetric;
}

export interface WeatherMetric {
  temp: number;
  heatIndex: number;
  dewpt: number;
  windChill: number;
  windSpeed: number;
  windGust: number;
  pressure: number;
  precipRate: number;
  precipTotal: number;
  elev: number;
}

export interface MetricData {
  temp: number | null;
  humidity: number | null;
  heatIndex: number | null;
  dewPoint: number | null;
  windSpeed: number | null;
  windChill: number | null;
  windGust: number | null;
  windDir: number | null;
  pressure: number | null;
  precipRate: number | null;
  precipAccum: number | null;
  uv: number | null;
}
