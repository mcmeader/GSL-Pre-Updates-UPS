import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ExcelIconComponent } from './excel-icon.component';

describe('ExcelIconComponent', () => {
  let component: ExcelIconComponent;
  let fixture: ComponentFixture<ExcelIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExcelIconComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExcelIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('sendExportExcelSignal', () => {
    it('should emit event on clicking export excel if not disabled', () => {
      const excelEmitSpy = spyOn(component.exportExcelEvent, 'emit');
      component.isDisabled = false;
      component.sendExportExcelSignal();
      expect(excelEmitSpy).toHaveBeenCalled();
    });

    it('should NOT emit event on clicking export excel if disabled', () => {
      const excelEmitSpy = spyOn(component.exportExcelEvent, 'emit');
      component.isDisabled = true;
      component.sendExportExcelSignal();
      expect(excelEmitSpy).toHaveBeenCalledTimes(0);
    });
  });
});
