import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { NavIconComponent } from './nav-icon.component';

describe('NavIconComponent', () => {
  let component: NavIconComponent;
  let fixture: ComponentFixture<NavIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NavIconComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NavIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
