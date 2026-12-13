import { describe, it, expect } from 'vitest';
import { savedLocationsReducer } from './savedLocationsReducer';
import type { SavedLocation } from '../types';

const mockLocation: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'idle',
};

describe('savedLocationsReducer', () => {
  it('should add a new location', () => {
    const newState = savedLocationsReducer([], { type: 'ADD', payload: mockLocation });
    expect(newState).toHaveLength(1);
    expect(newState[0]).toEqual(mockLocation);
  });

  it('should remove a location', () => {
    const state = [mockLocation];
    const newState = savedLocationsReducer(state, { type: 'REMOVE', payload: '1' });
    expect(newState).toHaveLength(0);
  });

  it('should set status to loading on FETCH_START', () => {
    const state = [mockLocation];
    const newState = savedLocationsReducer(state, { type: 'FETCH_START', payload: '1' });
    expect(newState[0].status).toBe('loading');
  });

  it('should update weather and status on FETCH_SUCCESS', () => {
    const state = [{ ...mockLocation, status: 'loading' as const }];
    const weather = { tempC: 20, code: 0, fetchedAt: 123456789 };
    const newState = savedLocationsReducer(state, {
      type: 'FETCH_SUCCESS',
      payload: { id: '1', weather },
    });
    expect(newState[0].status).toBe('success');
    expect(newState[0].weather).toEqual(weather);
  });

  it('should update error and status on FETCH_ERROR', () => {
    const state = [{ ...mockLocation, status: 'loading' as const }];
    const newState = savedLocationsReducer(state, {
      type: 'FETCH_ERROR',
      payload: { id: '1', error: 'Network fail' },
    });
    expect(newState[0].status).toBe('error');
    expect(newState[0].error).toBe('Network fail');
  });

  it('should reset status to idle on FETCH_ABORT', () => {
    const state = [{ ...mockLocation, status: 'loading' as const }];
    const newState = savedLocationsReducer(state, { type: 'FETCH_ABORT', payload: '1' });
    expect(newState[0].status).toBe('idle');
  });
});
