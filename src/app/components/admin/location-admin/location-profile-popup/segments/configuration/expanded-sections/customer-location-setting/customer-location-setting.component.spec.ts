import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { CustomerLocationSettingComponent } from './customer-location-setting.component';

describe('CustomerLocationSettingComponent', () => {
  let component: CustomerLocationSettingComponent;
  let fixture: ComponentFixture<CustomerLocationSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CustomerLocationSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerLocationSettingComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      test: new FormControl(),
      customerLocationDetails: new FormArray([]),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
