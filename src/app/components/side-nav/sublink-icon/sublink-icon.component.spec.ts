import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { SublinkIconComponent } from './sublink-icon.component';

describe('SublinkIconComponent', () => {
  let component: SublinkIconComponent;
  let fixture: ComponentFixture<SublinkIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SublinkIconComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SublinkIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
