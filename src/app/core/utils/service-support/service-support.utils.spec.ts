import { DatePipe } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ServiceSupportUtils } from './service-support.utils';

describe('ServiceSupportUtils', () => {
  let utils: ServiceSupportUtils;
  let datePipe: DatePipe;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [DatePipe, ServiceSupportUtils],
    });

    utils = TestBed.inject(ServiceSupportUtils);
    datePipe = TestBed.inject(DatePipe);
  });

  it('should format date as MM/dd/YYYY', () => {
    const testDate = new Date('2023-12-25T00:00:00');
    const formatted = utils.getMonthFirstFormattedDate(testDate);

    const expected = datePipe.transform(testDate, 'MM/dd/yyyy') as string;

    expect(formatted).toBe(expected);
  });

  it('should return empty string if date is undefined', () => {
    const formatted = utils.getMonthFirstFormattedDate(undefined as any);
    expect(formatted).toBe('');
  });

  it('should return empty string if date is null', () => {
    const formatted = utils.getMonthFirstFormattedDate(null as any);
    expect(formatted).toBe('');
  });

  it('should call datePipe.transform with correct format', () => {
    const spy = spyOn(datePipe, 'transform').and.callThrough();
    const date = new Date('2023-01-15');

    utils.getMonthFirstFormattedDate(date);

    expect(spy).toHaveBeenCalledWith(date, 'MM/dd/yyyy');
  });
});
