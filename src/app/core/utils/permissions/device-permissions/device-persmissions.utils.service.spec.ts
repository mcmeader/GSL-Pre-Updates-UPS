import { TestBed } from '@angular/core/testing';

import { DevicePersmissionsUtilsService } from './device-persmissions.utils.service';

describe('DevicePersmissionsUtilsService', () => {
  let service: DevicePersmissionsUtilsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(DevicePersmissionsUtilsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
