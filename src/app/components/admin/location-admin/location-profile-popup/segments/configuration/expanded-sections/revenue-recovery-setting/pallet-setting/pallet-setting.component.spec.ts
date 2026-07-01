import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { PalletSettingComponent } from './pallet-setting.component';

describe('PalletSettingComponent', () => {
  let component: PalletSettingComponent;
  let fixture: ComponentFixture<PalletSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PalletSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(PalletSettingComponent);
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
