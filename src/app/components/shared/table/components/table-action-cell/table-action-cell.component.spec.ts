import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableActionCellComponent } from './table-action-cell.component';

describe('TableActionCellComponent', () => {
  let component: TableActionCellComponent;
  let fixture: ComponentFixture<TableActionCellComponent>;
  const mockData = {
    id: 84071767,
    apiKey: false,
    byod: false,
    country: 'US',
    district: '7',
    gioEnabled: true,
    hubSlic: null,
    ido: false,
    locationCode: 'ABCDFG',
    locationName: 'ABCDF',
    locationSetup: null,
    messaging: true,
    pkgSlic: 'ABCDF',
    region: '32',
  };
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableActionCellComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableActionCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clickEdit', () => {
    it('should emit edit event when edit button is clicked', () => {
      spyOn(component.emitEditButton, 'emit');
      component.clickEdit(mockData);
      expect(component.emitEditButton.emit).toHaveBeenCalled();
    });
  });

  describe('clickDelete', () => {
    it('should emit delete event when delete button is clicked', () => {
      spyOn(component.emitDeleteButton, 'emit');
      component.clickDelete(mockData);
      expect(component.emitDeleteButton.emit).toHaveBeenCalled();
    });
  });
});
