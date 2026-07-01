import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import type { RevenueRecoveryDetails } from '@models/admin/location-config.model';
import { RevenueRecoverySettingComponent } from './revenue-recovery-setting.component';

describe('RevenueRecoverySettingComponent', () => {
  let component: RevenueRecoverySettingComponent;
  let fixture: ComponentFixture<RevenueRecoverySettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RevenueRecoverySettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(RevenueRecoverySettingComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      test: new FormControl(),
    });
    component.initialVals = {} as RevenueRecoveryDetails;
    component.unit = 'I';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
