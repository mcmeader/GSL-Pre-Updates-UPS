import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ReportFormatComponent } from './report-format.component';
import { Options } from './report-format.constants';

describe('ReportFormatComponent', () => {
  let component: ReportFormatComponent;
  let fixture: ComponentFixture<ReportFormatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReportFormatComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReportFormatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('sendRadioButtonChange', () => {
    it('should emit correct value when PDF button clicked', () => {
      const value = { target: { id: 'PDF' } } as unknown as Event;
      const emitSpy = spyOn(component.emitRadioChange, 'emit');
      component.sendRadioButtonChange(value);
      expect(emitSpy).toHaveBeenCalledWith(Options.PDF);
    });

    it('should emit correct value when CSV button clicked', () => {
      const value = { target: { id: 'CSV' } } as unknown as Event;
      const emitSpy = spyOn(component.emitRadioChange, 'emit');
      component.sendRadioButtonChange(value);
      expect(emitSpy).toHaveBeenCalledWith(Options.CSV);
    });
  });
});
