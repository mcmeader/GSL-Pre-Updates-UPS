import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PackageSettingComponent } from './package-setting.component';
import { FormControl, FormGroup } from '@angular/forms';

describe('PackageSettingComponent', () => {
  let component: PackageSettingComponent;
  let fixture: ComponentFixture<PackageSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackageSettingComponent],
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
