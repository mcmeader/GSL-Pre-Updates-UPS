import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TableHeaderComponent } from './table-header.component';

describe('TableHeaderComponent', () => {
  let component: TableHeaderComponent;
  let fixture: ComponentFixture<TableHeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TableHeaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('sendAddItemSignal', () => {
    it('should emit event on getting add item event from new-item-icon', () => {
      const addItemSpy = spyOn(component.addItemEvent, 'emit');
      component.sendAddItemSignal(true);
      expect(addItemSpy).toHaveBeenCalled();
    });
  });

  describe('sendFilterSignal', () => {
    it('should emit event on getting clear filter event from filter-icon', () => {
      const clearFilterSpy = spyOn(component.clearFilterEvent, 'emit');
      component.sendFilterSignal();
      expect(clearFilterSpy).toHaveBeenCalled();
    });
  });

  describe('sendExportExcelSignal', () => {
    it('should emit event on getting export excel event from excel-icon', () => {
      const excelSpy = spyOn(component.exportExcelEvent, 'emit');
      component.sendExportExcelSignal();
      expect(excelSpy).toHaveBeenCalled();
    });
  });

  describe('sendSearchSignal', () => {
    it('should emit event on getting search event from header-search', () => {
      const searchSpy = spyOn(component.searchEvent, 'emit');
      const event = { target: { value: 'test' } } as unknown as Event;
      component.sendSearchSignal(event);
      expect(searchSpy).toHaveBeenCalledWith('test');
    });
  });

  describe('sendRadioButtonChange', () => {
    it('should emit event on radio button value change from radio-button', () => {
      const radioButtonSpy = spyOn(component.exportRadioButtonChange, 'emit');
      const event = 'test' as unknown as Event;
      component.sendRadioButtonChange(event);
      expect(radioButtonSpy).toHaveBeenCalledWith(event);
    });
  });
});
