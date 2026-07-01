import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ColumnFormComponent } from './column-form.component';

describe('ColumnFormComponent', () => {
  let component: ColumnFormComponent;
  let fixture: ComponentFixture<ColumnFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ColumnFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ColumnFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize displayedData with input data', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];
      component.data = mockData;
      component.displayedData = [];
      component.ngOnInit();
      expect(component.displayedData).toEqual(mockData);
    });
  });

  describe('ngOnChanges', () => {
    it('should update data on data change', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];
      component.data = mockData;
      component.displayedData = [];
      component.allSelected = true;
      component.isButtonDisabled = false;

      component.ngOnChanges({
        data: {
          currentValue: mockData,
          firstChange: false,
          isFirstChange: () => false,
          previousValue: [],
        },
      });
      expect(component.displayedData).toEqual(mockData);
      expect(component.allSelected).toBeFalse();
      expect(component.isButtonDisabled).toBeTrue();
    });
  });

  describe('onAllSelect', () => {
    it('should select all values if unselected', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];
      component.data = mockData;
      component.allSelected = true;
      component.isButtonDisabled = true;

      spyOn(component.emitCheckboxesSelected, 'emit');

      component.onAllSelect();
      expect(component.data.every((item) => item.selected === true)).toBeTrue();
      expect(component.isButtonDisabled).toBeFalse();
      expect(component.emitCheckboxesSelected.emit).toHaveBeenCalledWith(false);
    });

    it('should unselect all values if selected', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: true,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: true,
        },
      ];
      component.data = mockData;
      component.allSelected = false;
      component.isButtonDisabled = false;

      spyOn(component.emitCheckboxesSelected, 'emit');

      component.onAllSelect();
      expect(
        component.data.every((item) => item.selected === false),
      ).toBeTrue();
      expect(component.isButtonDisabled).toBeTrue();
      expect(component.emitCheckboxesSelected.emit).toHaveBeenCalledWith(true);
    });
  });

  describe('search', () => {
    it('should filter displayed data based on search value', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];
      component.isGroupForm = false;
      component.data = mockData;
      component.search('TeSt 1');
      expect(component.displayedData).toEqual([mockData[0]]);
    });

    it('should reset displayed data if no search value', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];
      component.isGroupForm = false;
      component.data = mockData;
      component.displayedData = [];
      component.search('');
      expect(component.displayedData).toEqual(mockData);
    });
  });

  describe('clearSearch', () => {
    it('should reset search text and show all values again', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];
      component.data = mockData;
      component.displayedData = [];
      component.searchValue = 'test';
      component.clearSearch();

      expect(component.displayedData).toEqual(mockData);
      expect(component.searchValue).toBe('');
    });
  });

  describe('onAssignUnassignClick', () => {
    it('should emit all values that have been selected', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: true,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];

      component.data = mockData;
      component.allSelected = true;
      component.searchValue = 'test';
      spyOn(component.emitAssignUnassign, 'emit');

      component.onAssignUnassignClick();

      expect(component.emitAssignUnassign.emit).toHaveBeenCalledWith([
        mockData[0],
      ]);
      expect(
        component.data.every((item) => item.selected === false),
      ).toBeTrue();
      expect(component.allSelected).toBeFalse();
    });
  });

  describe('onCheckboxChanges', () => {
    function testCheckboxChanges(
      mockData: any[],
      expectedAllSelected: boolean,
      expectedIsButtonDisabled: boolean,
      expectedEmitValue: boolean,
    ) {
      component.data = mockData;
      component.allSelected = !expectedAllSelected;
      component.isButtonDisabled = !expectedIsButtonDisabled;
      spyOn(component.emitCheckboxesSelected, 'emit');

      component.onCheckboxChanges();

      expect(component.emitCheckboxesSelected.emit).toHaveBeenCalledWith(
        expectedEmitValue,
      );
      expect(component.isButtonDisabled).toEqual(expectedIsButtonDisabled);
      expect(component.allSelected).toEqual(expectedAllSelected);
    }

    it('should emit false update value if not all options have been selected', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: true,
        },
      ];

      testCheckboxChanges(mockData, false, false, false);
    });

    it('should emit false update value if no items selected', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: false,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: false,
        },
      ];

      testCheckboxChanges(mockData, false, true, true);
    });

    it('should emit true update value if all options have been selected', () => {
      const mockData = [
        {
          data: {
            code: '1',
            uapPublicId: '1',
            name: 'test 1',
            uapStatus: '',
          },
          selected: true,
        },
        {
          data: {
            code: '2',
            uapPublicId: '2',
            name: 'test 2',
            uapStatus: '',
          },
          selected: true,
        },
      ];

      testCheckboxChanges(mockData, true, false, false);
    });
  });
});
