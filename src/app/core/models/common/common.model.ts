export enum SORTS_TYPES {
  SUNRISE = 'Sunrise - S',
  MORNING = 'Morning - M',
  DAY = 'Day - D',
  TWILIGHT = 'Twilight - T',
  NIGHT = 'Night - N',
  PRELOAD = 'Preload - P',
  LOCAL = 'Local - L',
  AFTERNOON = 'Afternoon - A',
}
export interface FileContent {
  trackingNumbers: string[];
  locations?: string[];
}
