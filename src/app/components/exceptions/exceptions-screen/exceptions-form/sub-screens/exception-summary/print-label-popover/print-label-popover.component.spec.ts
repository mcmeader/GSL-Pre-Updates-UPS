import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrintLabel } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { PrintLabelPopoverComponent } from './print-label-popover.component';
import { ADL, INF, LABELS, RTS } from './print-label-popover.constants';
describe('PrintLabelPopoverComponent', () => {
  let component: PrintLabelPopoverComponent;
  let fixture: ComponentFixture<PrintLabelPopoverComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [PrintLabelPopoverComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintLabelPopoverComponent);
    component = fixture.componentInstance;

    component.options = [
      { labelType: LABELS.INF, txID: '1' },
      { labelType: LABELS.RTS, txID: '2' },
      { labelType: LABELS.ADL, txID: '3' },
    ];
    fixture.detectChanges();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should map options to LabelOption[] and sort by label', () => {
      const mockOptions: PrintLabel[] = [
        { labelType: LABELS.INF, txID: '1' },
        { labelType: LABELS.RTS, txID: '2' },
        { labelType: LABELS.ADL, txID: '3' },
      ];

      component.options = mockOptions;

      fixture.detectChanges(); // triggers ngOnInit()

      expect(component.availableOptions.length).toBe(3);

      // Expect the mapped objects to contain the right structure
      expect(component.availableOptions).toEqual([
        jasmine.objectContaining({ label: ADL.label, data: mockOptions[2] }),
        jasmine.objectContaining({ label: INF.label, data: mockOptions[0] }),
        jasmine.objectContaining({ label: RTS.label, data: mockOptions[1] }),
      ]);

      // Ensure sorted alphabetically by label
      const labels = component.availableOptions.map((o) => o.label);
      expect(labels).toEqual([...labels].sort());
    });
  });

  describe('printLabel', () => {
    it('should emit selected option in printLabel()', () => {
      const mockData = { labelType: LABELS.RTS, txID: '3' };
      const mappedOption = { ...RTS, data: mockData };

      spyOn(component.selectedOption, 'emit');

      component.printLabel(mappedOption);

      expect(component.selectedOption.emit).toHaveBeenCalledWith({
        data: mockData,
        filename: RTS.filename,
      });
    });

    it('should NOT emit if labelOption.data is missing', () => {
      const invalidOption = { ...RTS, data: undefined };

      spyOn(component.selectedOption, 'emit');

      component.printLabel(invalidOption as any);

      expect(component.selectedOption.emit).not.toHaveBeenCalled();
    });
  });
});
