import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { PackageSettingComponent } from './package-setting.component';

describe('PackageSettingComponent', () => {
  let component: PackageSettingComponent;
  let fixture: ComponentFixture<PackageSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackageSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PackageSettingComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      test: new FormControl(),
    });
    component.unit = 'I';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
