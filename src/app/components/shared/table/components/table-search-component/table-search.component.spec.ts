import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { SpecialCharacters } from 'src/app/core/enums';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TableSearchComponent } from './table-search.component';

describe('TableSearchComponent', () => {
  let component: TableSearchComponent;
  let fixture: ComponentFixture<TableSearchComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableSearchComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TableSearchComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    component.columnName = 'test';
    component.control = new FormControl('12345');
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('search', () => {
    it('should emit the inputted event', () => {
      const mockSelectAction = spyOn(component.emitSearch, 'emit');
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
      const emitSearchEmitSpy = spyOn(component.emitSearch, 'emit');
      component.clearText();
      expect(component.control.value).toBe('');
      expect(emitSearchEmitSpy).toHaveBeenCalled();
    });
  });
});
