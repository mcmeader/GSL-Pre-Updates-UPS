import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TwoColumnFormComponent } from './two-column-form.component';
import { TwoColumnFormData } from './two-column-form.constants';

describe('TwoColumnFormComponent', () => {
  let component: TwoColumnFormComponent;
  let fixture: ComponentFixture<TwoColumnFormComponent>;

  const mockAssigned: TwoColumnFormData[] = [
    {
      data: {
        uapPublicId: '1',
        uapStatus: '',
        code: 'A1',
        name: 'Alpha',
      },
      selected: true,
    },
    {
      data: { uapPublicId: '2', uapStatus: '', code: 'A2', name: 'Beta' },
      selected: true,
    },
  ];

  const mockAvailable: TwoColumnFormData[] = [
    {
      data: { uapPublicId: '1', uapStatus: '', code: 'B1', name: 'Charlie' },
      selected: false,
    },
    {
      data: { uapPublicId: '2', uapStatus: '', code: 'B2', name: 'Delta' },
      selected: false,
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TwoColumnFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TwoColumnFormComponent);
    component = fixture.componentInstance;

    component.assignedHeaderText = 'Assigned';
    component.availableHeaderText = 'Available';
    component.assignedData = [...mockAssigned];
    component.availableData = [...mockAvailable];
    component.isLocationGroupForm = false;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onAssignUnassign', () => {
    it('should move items from assignedData to availableData', () => {
      const moved = [mockAssigned[0]];

      spyOn(component.canSubmitForm, 'emit');
      spyOn(component.updateAssignedValues, 'emit');

      component.onAssignUnassign(moved, true);

      expect(
        component.availableData.some((i) => i.data.code === 'A1'),
      ).toBeTrue();
      expect(
        component.assignedData.some((i) => i.data.code === 'A1'),
      ).toBeFalse();

      expect(component.canSubmitForm.emit).toHaveBeenCalledWith(true);
      expect(component.updateAssignedValues.emit).toHaveBeenCalled();
    });

    it('should move items from availableData to assignedData', () => {
      const moved = [mockAvailable[1]];

      component.onAssignUnassign(moved, false);

      expect(
        component.assignedData.some((i) => i.data.code === 'B2'),
      ).toBeTrue();
      expect(
        component.availableData.some((i) => i.data.code === 'B2'),
      ).toBeFalse();
    });

    it('should remove by code when isLocationGroupForm = true', () => {
      component.isLocationGroupForm = true;

      const moved = [
        {
          data: { uapPublicId: '2', uapStatus: '', code: 'A2', name: 'Beta' },
          selected: true,
        },
      ];

      component.onAssignUnassign(moved, true);

      expect(
        component.assignedData.some((i) => i.data.code === 'A2'),
      ).toBeFalse();
    });

    it('should sort by name when isLocationGroupForm = false', () => {
      component.isLocationGroupForm = false;

      component.assignedData = [
        {
          data: { uapPublicId: '1', uapStatus: '', code: 'X', name: 'Zulu' },
          selected: true,
        },
        {
          data: { uapPublicId: '2', uapStatus: '', code: 'Y', name: 'Alpha' },
          selected: true,
        },
      ];

      component['sortValues']();

      expect(component.assignedData[0].data.name).toBe('Alpha');
      expect(component.assignedData[1].data.name).toBe('Zulu');
    });

    it('should sort by code when isLocationGroupForm = true', () => {
      component.isLocationGroupForm = true;

      component.availableData = [
        {
          data: { uapPublicId: '1', uapStatus: '', code: 'C3', name: 'Item' },
          selected: false,
        },
        {
          data: { uapPublicId: '2', uapStatus: '', code: 'A1', name: 'Item' },
          selected: false,
        },
      ];

      component['sortValues']();

      expect(component.availableData[0].data.code).toBe('A1');
      expect(component.availableData[1].data.code).toBe('C3');
    });

    it('should correctly format total data with selected flags', () => {
      const formatted = component['formatTotalData']();

      const assigned = formatted.filter((f) => f.selected === true);
      const available = formatted.filter((f) => f.selected === false);

      expect(assigned.length).toBe(component.assignedData.length);
      expect(available.length).toBe(component.availableData.length);
    });
  });

  describe('onCheckValue', () => {
    it('should disable assigned column when clicking available routes and newValue = false', () => {
      component.onCheckValue(false, true);
      expect(component.disableAssignedColumn).toBeTrue();
      expect(component.disableAvailableColumn).toBeFalse();
    });

    it('should disable available column when clicking assigned routes and newValue = false', () => {
      component.onCheckValue(false, false);
      expect(component.disableAvailableColumn).toBeTrue();
      expect(component.disableAssignedColumn).toBeFalse();
    });

    it('should reset disable flags when sortValues() is called', () => {
      component.disableAssignedColumn = true;
      component.disableAvailableColumn = true;

      component['sortValues']();

      expect(component.disableAssignedColumn).toBeFalse();
      expect(component.disableAvailableColumn).toBeFalse();
    });
  });
});
