import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TableHeaderComponent } from './table-header.component';

describe('TableHeaderComponent', () => {
  let component: TableHeaderComponent;
  let fixture: ComponentFixture<TableHeaderComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TableHeaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(TableHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('sendAddItemSignal', () => {
    it('should emit event on getting add item event from new-item-icon', () => {
      const addItemSpy = vi.spyOn(component.addItemEvent, 'emit');
      component.sendAddItemSignal(true);
      expect(addItemSpy).toHaveBeenCalled();
    });
  });

  describe('sendFilterSignal', () => {
    it('should emit event on getting clear filter event from filter-icon', () => {
      const clearFilterSpy = vi.spyOn(component.clearFilterEvent, 'emit');
      component.sendFilterSignal();
      expect(clearFilterSpy).toHaveBeenCalled();
    });
  });

  describe('sendExportExcelSignal', () => {
    it('should emit event on getting export excel event from excel-icon', () => {
      const excelSpy = vi.spyOn(component.exportExcelEvent, 'emit');
      component.sendExportExcelSignal();
      expect(excelSpy).toHaveBeenCalled();
    });
  });

  describe('sendSearchSignal', () => {
    it('should emit event on getting search event from header-search', () => {
      const searchSpy = vi.spyOn(component.searchEvent, 'emit');
      const event = { target: { value: 'test' } } as unknown as Event;
      component.sendSearchSignal(event);
      expect(searchSpy).toHaveBeenCalledWith('test');
    });
  });

  describe('sendRadioButtonChange', () => {
    it('should emit event on radio button value change from radio-button', () => {
      const radioButtonSpy = vi.spyOn(
        component.exportRadioButtonChange,
        'emit',
      );
      const event = 'test' as unknown as Event;
      component.sendRadioButtonChange(event);
      expect(radioButtonSpy).toHaveBeenCalledWith(event);
    });
  });
});
