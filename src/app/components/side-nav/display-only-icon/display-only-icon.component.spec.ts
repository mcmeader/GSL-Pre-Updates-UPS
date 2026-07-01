import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DisplayOnlyIconComponent } from './display-only-icon.component';

describe('DisplayOnlyIconComponent', () => {
  let component: DisplayOnlyIconComponent;
  let fixture: ComponentFixture<DisplayOnlyIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DisplayOnlyIconComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DisplayOnlyIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
