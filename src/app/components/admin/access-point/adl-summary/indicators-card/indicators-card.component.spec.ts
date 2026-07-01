import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { IndicatorsCardComponent } from './indicators-card.component';

describe('IndicatorsCardComponent', () => {
  let component: IndicatorsCardComponent;
  let fixture: ComponentFixture<IndicatorsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [IndicatorsCardComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(IndicatorsCardComponent);
    component = fixture.componentInstance;
    component.indicatorData = [];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should correctly push indicator section data', () => {
      const expectedValues = [
        [true, true, true, true, true],
        [false, false, false, false, false],
        [true, true, true, true, true],
      ];
      component.indicatorData = [
        true,
        true,
        true,
        true,
        true,
        false,
        false,
        false,
        false,
        false,
        true,
        true,
        true,
        true,
        true,
      ];
      component.dataRows = [];
      component.ngOnInit();
      expect(component.dataRows).toEqual(expectedValues);
    });
  });
});
