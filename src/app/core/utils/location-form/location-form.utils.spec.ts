import { TestBed } from '@angular/core/testing';
import { LocationFormUtil } from './location-form.utils';

describe('LocationFormUtil', () => {
  let utils: LocationFormUtil;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [LocationFormUtil],
    });
    utils = TestBed.inject(LocationFormUtil);
  });

  it('should be created', () => {
    expect(utils).toBeTruthy();
  });
});
