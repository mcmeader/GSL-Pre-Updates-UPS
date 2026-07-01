import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MOCK_ONDEMAND_PICKUP_DATA } from '../../pickup.constants';
import { AddressSectionComponent } from './address-section.component';

describe('AddressSectionComponent', () => {
  let component: AddressSectionComponent;
  let fixture: ComponentFixture<AddressSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddressSectionComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [FormBuilder],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressSectionComponent);
    component = fixture.componentInstance;

    component.data = MOCK_ONDEMAND_PICKUP_DATA.response.originalAddress;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
