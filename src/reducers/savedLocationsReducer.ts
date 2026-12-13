import type { SavedLocation, WeatherData } from '../types';

export type Action =
  | { type: 'ADD'; payload: SavedLocation }
  | { type: 'REMOVE'; payload: string }
  | { type: 'FETCH_START'; payload: string }
  | { type: 'FETCH_SUCCESS'; payload: { id: string; weather: WeatherData } }
  | { type: 'FETCH_ERROR'; payload: { id: string; error: string } }
  | { type: 'FETCH_ABORT'; payload: string };

export const savedLocationsReducer = (state: SavedLocation[], action: Action): SavedLocation[] => {
  switch (action.type) {
    case 'ADD':
      return [...state, action.payload];
    case 'REMOVE':
      return state.filter((loc) => loc.id !== action.payload);
    case 'FETCH_START':
      return state.map((loc) =>
        loc.id === action.payload ? { ...loc, status: 'loading', error: undefined } : loc,
      );
    case 'FETCH_SUCCESS':
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'success', weather: action.payload.weather }
          : loc,
      );
    case 'FETCH_ERROR':
      return state.map((loc) =>
        loc.id === action.payload.id
          ? { ...loc, status: 'error', error: action.payload.error }
          : loc,
      );
    case 'FETCH_ABORT':
      return state.map((loc) => (loc.id === action.payload ? { ...loc, status: 'idle' } : loc));
    default:
      return state;
  }
};
