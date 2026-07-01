import { TestBed } from '@angular/core/testing';
import { ErrorMessageService } from './errormessage.service';
describe('ErrorMessageService', () => {
  let service: ErrorMessageService;
  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ErrorMessageService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('add', () => {
    it('should add error message', () => {
      service.add('Error Message');
      expect(service.message.length).toBe(1);
    });
  });
  describe('clear', () => {
    it('should clear error message', () => {
      service.clear();
      expect(service.message.length).toBe(0);
    });
  });
});
