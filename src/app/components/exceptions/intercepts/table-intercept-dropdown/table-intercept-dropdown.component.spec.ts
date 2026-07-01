import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MOCK_INTERCEPT_SUMMARY } from '../intercepts.constants';
import { TableInterceptDropdownComponent } from './table-intercept-dropdown.component';
import { DROPDOWN_TEXTS } from './table-intercept-dropdown.constants';

describe('TableInterceptDropdownComponent', () => {
  let component: TableInterceptDropdownComponent;
  let fixture: ComponentFixture<TableInterceptDropdownComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      declarations: [TableInterceptDropdownComponent],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableInterceptDropdownComponent);
    component = fixture.componentInstance;
    component.data = { ...MOCK_INTERCEPT_SUMMARY[0] };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should have intercept summary data passed in from parent component', () => {
      expect(component.data).toBeDefined();
      expect(
        MOCK_INTERCEPT_SUMMARY.some(
          (summary) => summary.trackingNumber === component.data.trackingNumber,
        ),
      ).toBeTruthy();
    });

    it('should have the required headers for each data type', () => {
      expect(component.HEADERS).toBeDefined();
      expect(Object.keys(component.HEADERS).length).toEqual(
        Object.keys(DROPDOWN_TEXTS.HEADERS).length,
      );
    });

    it('should have the required labels for each data type', () => {
      expect(component.LABELS).toBeDefined();
      expect(Object.keys(component.LABELS).length).toEqual(
        Object.keys(DROPDOWN_TEXTS.LABELS).length,
      );
    });
  });
});
