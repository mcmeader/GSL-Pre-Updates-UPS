import { CUSTOM_ELEMENTS_SCHEMA, TemplateRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TemplateMarkerDirective } from './template-marker.directive';

describe('TemplateMarkerDirective', () => {
  let directive: TemplateMarkerDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TemplateMarkerDirective],
      providers: [TemplateRef, TemplateMarkerDirective],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
    directive = TestBed.inject(TemplateMarkerDirective);
  });

  it('should create', () => {
    expect(directive).toBeTruthy();
  });
});
