import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CarryOverLoadsUtils } from 'src/app/core/utils/carry-over-loads/carry-over-loads.utils';
import { SmartBagCheckComponentComponent } from './smart-bag-check-component.component';

describe('SmartBagCheckComponentComponent', () => {
  let component: SmartBagCheckComponentComponent;
  let fixture: ComponentFixture<SmartBagCheckComponentComponent>;
  let mockDialogRef: jasmine.SpyObj<
    MatDialogRef<SmartBagCheckComponentComponent>
  >;
  let mockCarryOverLoadUtils: jasmine.SpyObj<CarryOverLoadsUtils>;

  const mockData = {
    selectedLoad: { id: 'load123' } as any,
    response: [
      { bag: 'bag1', loadName: 'loadA' },
      { bag: 'bag2', loadName: 'loadB' },
    ],
    carryLoadsForm: new FormGroup({
      closeDate: new FormControl(new Date()),
      closeTime: new FormControl('12:00'),
    }),
  };

  beforeEach(async () => {
    mockDialogRef = jasmine.createSpyObj('MatDialogRef', ['close']);
    mockCarryOverLoadUtils = jasmine.createSpyObj('CarryOverLoadsUtils', [
      'closeTheLoad',
    ]);

    await TestBed.configureTestingModule({
      declarations: [SmartBagCheckComponentComponent],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: CarryOverLoadsUtils, useValue: mockCarryOverLoadUtils },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SmartBagCheckComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should populate tableData on ngOnInit', () => {
    component.ngOnInit();
    expect(component.tableData.length).toBe(2);
    expect(component.tableData[0].bag).toBe('bag1');
    expect(component.tableData[1].loadName).toBe('loadB');
  });

  it('should call processAutoClink with false on leftButtonClick', () => {
    spyOn(component, 'processAutoClink');
    component.leftButtonClick();
    expect(component.processAutoClink).toHaveBeenCalledWith(false);
  });

  it('should call processAutoClink with true on rightButtonClick', () => {
    spyOn(component, 'processAutoClink');
    component.rightButtonClick();
    expect(component.processAutoClink).toHaveBeenCalledWith(true);
  });

  it('should call carryOverLoadUtils.closeTheLoad with correct params in processAutoClink', () => {
    component.processAutoClink(true);
    expect(mockCarryOverLoadUtils.closeTheLoad).toHaveBeenCalledWith(
      [mockData.selectedLoad],
      new Date(),
      mockData.carryLoadsForm.get('closeTime')?.value ?? '11:11',
      mockData.carryLoadsForm,
      0,
      false,
      mockData.selectedLoad.id,
      true,
    );
  });

  it('should close the dialog on onClose', () => {
    component.onClose();
    expect(mockDialogRef.close).toHaveBeenCalled();
  });

  it('getLeftButton should return correct config', () => {
    const leftButton = component.getLeftButton;
    expect(leftButton.type).toBe(component.BUTTON_TYPES.CANCEL_BUTTON);
    expect(leftButton.text).toBe(component.CONSTANTS.LEFT_BUTTON);
  });

  it('getRightButton should return correct config', () => {
    const rightButton = component.getRightButton;
    expect(rightButton.type).toBe(component.BUTTON_TYPES.TEXT_BUTTON);
    expect(rightButton.text).toBe(component.CONSTANTS.RIGHT_BUTTON);
    expect(rightButton.disable).toBeFalse();
  });
});
``;
