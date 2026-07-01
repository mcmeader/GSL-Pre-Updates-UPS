import { TestBed } from '@angular/core/testing';

import { SciReportService } from './sci-report.service';

describe('SciReportService', () => {
  let service: SciReportService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SciReportService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
