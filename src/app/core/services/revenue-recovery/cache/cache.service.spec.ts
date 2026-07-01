import { TestBed } from '@angular/core/testing';

import { CacheService } from './cache.service';

describe('CacheService', () => {
  let service: CacheService;
  const key = 'data';
  const mockData = {
    userId: 1,
  };
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CacheService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should set data on cache when set method called', () => {
    const spySet = spyOn(service['cache'], 'set');
    service.set(key, mockData);
    expect(spySet).toHaveBeenCalled();
  });
  it('should get data from cache when get method called', () => {
    service.set(key, mockData);
    const cachedData = service.get(key);
    expect(cachedData).toEqual(mockData);
  });
  it('should delete selected key data', () => {
    const spyDelete = spyOn(service['cache'], 'delete');
    service.clear('key');
    expect(spyDelete).toHaveBeenCalled();
  });
  it('should clear all data', () => {
    const spyClear = spyOn(service['cache'], 'clear');
    service.clearAll();
    expect(spyClear).toHaveBeenCalled();
  });
});
