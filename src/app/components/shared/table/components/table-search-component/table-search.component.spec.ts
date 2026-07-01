import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { CommonUtils } from '@utils/common/common.utils';
import type { MockedObject } from 'vitest';
import { TableSearchComponent } from './table-search.component';

describe('TableSearchComponent', () => {
  let component: TableSearchComponent;
  let fixture: ComponentFixture<TableSearchComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [TableSearchComponent],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'formatTimeData',
          ]),
        },
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(TableSearchComponent);
    component = fixture.componentInstance;
    component.control = new FormControl('12345');
    component.columnName = '';
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('search', () => {
    it('should emit the inputted event', () => {
      const mockSelectAction = vi.spyOn(component.emitSearch, 'emit');
      const event = new KeyboardEvent('keydown', {
        keyCode: 65,
      });
      component.search(event);
      expect(mockSelectAction).toHaveBeenCalledWith(event);
    });
  });

  describe('preventSpecialCharacters', () => {
    it('should call common prevent special chars function', () => {
      const event = new KeyboardEvent('keydown', { keyCode: 65 });
      component.preventSpecialCharacters(event);
      expect(commonUtilSpy.preventSpecialCharacters).toHaveBeenCalledWith(
        event,
        SpecialCharacters.ALPHABET_NUMBER,
      );
    });
  });

  describe('clearText', () => {
    it('should clear the inputted text when clicked if showCancelButton is true', () => {
      component.control = new FormControl('12345');
      const emitSearchEmitSpy = vi.spyOn(component.emitSearch, 'emit');
      component.clearText();
      expect(component.control().value).toBe('');
      expect(emitSearchEmitSpy).toHaveBeenCalled();
    });
  });
});
