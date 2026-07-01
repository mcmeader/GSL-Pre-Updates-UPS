import { TestBed } from '@angular/core/testing';

import { UnitConfigurationService } from './unit-configuration.service';

describe('UnitConfigurationService', () => {
  let service: UnitConfigurationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UnitConfigurationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
