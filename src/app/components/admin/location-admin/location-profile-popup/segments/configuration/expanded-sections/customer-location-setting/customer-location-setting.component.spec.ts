import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomerLocationSettingComponent } from './customer-location-setting.component';
import { FormGroup, FormControl, FormArray } from '@angular/forms';

describe('CustomerLocationSettingComponent', () => {
  let component: CustomerLocationSettingComponent;
  let fixture: ComponentFixture<CustomerLocationSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerLocationSettingComponent],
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
