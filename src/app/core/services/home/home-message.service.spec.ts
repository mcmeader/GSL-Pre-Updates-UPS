import { TestBed } from '@angular/core/testing';

import { HomeMessageService } from './home-message.service';

describe('HomeMessageService', () => {
  let service: HomeMessageService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HomeMessageService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
