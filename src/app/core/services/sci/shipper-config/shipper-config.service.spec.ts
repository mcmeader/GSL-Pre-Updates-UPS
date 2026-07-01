import { TestBed } from '@angular/core/testing';

import { ShipperConfigService } from './shipper-config.service';

describe('ShipperConfigService', () => {
  let service: ShipperConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ShipperConfigService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
