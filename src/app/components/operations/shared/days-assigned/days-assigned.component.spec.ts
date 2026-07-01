import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Days } from 'src/app/core/models/operations/operations-scheduled-pickup.model';
import { DaysAssignedComponent } from './days-assigned.component';

describe('DaysAssignedComponent', () => {
  let component: DaysAssignedComponent;
  let fixture: ComponentFixture<DaysAssignedComponent>;

  const mockDays: Days = {
    sunday: false,
    monday: true,
    tuesday: false,
    wednesday: true,
    thursday: false,
    friday: true,
    saturday: false,
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DaysAssignedComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DaysAssignedComponent);
    component = fixture.componentInstance;
    component.data = { ...mockDays };
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize days and daysAssigned on ngOnChanges()', () => {
    component.ngOnChanges();

    expect(component.days.data.length).toBe(7);
    expect(component.days.data[1].day).toBe('Mo');
    expect(component.daysAssigned.monday).toBeTrue();
  });

  it('should assign values correctly via assignValues()', () => {
    const updatedDays: Days = {
      sunday: true,
      monday: true,
      tuesday: true,
      wednesday: true,
      thursday: true,
      friday: true,
      saturday: true,
    };

    component.assignValues(updatedDays);

    expect(component.daysAssigned.tuesday).toBeTrue();
    expect(component.daysAssigned.saturday).toBeTrue();
  });

  it('should toggle availability for a given day and emit updated days when not disabled', () => {
    spyOn(component.updateAvailabilityEvent, 'emit');

    component.ngOnChanges();
    const tuesday = component.days.data[2]; // Tu
    component.changeAvailability(tuesday);

    // The value should be toggled
    expect(component.days.data[2].value).toBe(tuesday.value);
    expect(component.daysAssigned.tuesday).toBe(component.days.data[2].value);

    // Should emit updated daysAssigned
    expect(component.updateAvailabilityEvent.emit).toHaveBeenCalledWith(
      component.daysAssigned,
    );
  });

  it('should emit original data when disabled is true', () => {
    component.disabled = true;
    spyOn(component.updateAvailabilityEvent, 'emit');

    component.ngOnChanges();
    const friday = component.days.data[5]; // Fr
    component.changeAvailability(friday);

    // Should emit original data instead of modified daysAssigned
    expect(component.updateAvailabilityEvent.emit).toHaveBeenCalledWith(
      component.data,
    );
  });

  it('should not break when data is null', () => {
    component.data = null as any;
    expect(() => component.ngOnChanges()).not.toThrow();
  });
});
