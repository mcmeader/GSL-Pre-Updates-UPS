import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminSearchComponent } from './admin-search.component';

describe('AdminSearchComponent', () => {
  let component: AdminSearchComponent;
  let fixture: ComponentFixture<AdminSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdminSearchComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should check Location Admin when respective radio button is selected', () => {
    const event = {
      target: {
        id: 'locationadmin',
      },
    } as unknown as Event;
    component.radioGroupValue(event);
    expect(component.selectedFilter).toBe('locationadmin');
  });

  it('should check User Admin when respective radio button is selected', () => {
    const event = {
      target: {
        id: 'useradmin',
      },
    } as unknown as Event;
    component.radioGroupValue(event);
    expect(component.selectedFilter).toBe('useradmin');
  });
});
