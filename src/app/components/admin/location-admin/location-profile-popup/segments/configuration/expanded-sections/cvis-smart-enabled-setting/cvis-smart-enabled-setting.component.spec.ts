import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvisSmartEnabledSettingComponent } from './cvis-smart-enabled-setting.component';
import { FormControl, FormGroup } from '@angular/forms';

describe('CvisSmartEnabledSettingComponent', () => {
  let component: CvisSmartEnabledSettingComponent;
  let fixture: ComponentFixture<CvisSmartEnabledSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CvisSmartEnabledSettingComponent],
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
