import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { CvisSmartEnabledSettingComponent } from './cvis-smart-enabled-setting.component';

describe('CvisSmartEnabledSettingComponent', () => {
  let component: CvisSmartEnabledSettingComponent;
  let fixture: ComponentFixture<CvisSmartEnabledSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvisSmartEnabledSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(CvisSmartEnabledSettingComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      test: new FormControl(),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
