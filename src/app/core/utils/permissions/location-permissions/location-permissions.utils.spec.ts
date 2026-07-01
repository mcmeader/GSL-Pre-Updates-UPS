import { TestBed } from '@angular/core/testing';
import { LocationPermissionUtils } from './location-permissions.utils';
import { UserRoles } from 'src/app/core/enums';

describe('LocationPermissionUtils', () => {
  let utils: LocationPermissionUtils;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    utils = TestBed.inject(LocationPermissionUtils);
  });

  it('should be created', () => {
    expect(utils).toBeTruthy();
  });
  describe('canEditLocation', () => {
    it('should able to edit location if role is admin', () => {
      const result = utils.canEditLocation(UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });
  });
});
