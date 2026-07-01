import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { ExcelIconComponent } from './excel-icon.component';

describe('ExcelIconComponent', () => {
  let component: ExcelIconComponent;
  let fixture: ComponentFixture<ExcelIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExcelIconComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExcelIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('sendExportExcelSignal', () => {
    it('should emit event on clicking export excel if not disabled', () => {
      const excelEmitSpy = vi.spyOn(component.exportExcelEvent, 'emit');
      component.isDisabled = false;
      component.sendExportExcelSignal();
      expect(excelEmitSpy).toHaveBeenCalled();
    });

    it('should NOT emit event on clicking export excel if disabled', () => {
      const excelEmitSpy = vi.spyOn(component.exportExcelEvent, 'emit');
      component.isDisabled = true;
      component.sendExportExcelSignal();
      expect(excelEmitSpy).toHaveBeenCalledTimes(0);
    });
  });
});
