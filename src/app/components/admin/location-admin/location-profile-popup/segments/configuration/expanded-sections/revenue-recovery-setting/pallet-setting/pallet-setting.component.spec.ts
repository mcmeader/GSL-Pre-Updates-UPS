import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PalletSettingComponent } from './pallet-setting.component';
import { FormGroup, FormControl } from '@angular/forms';

describe('PalletSettingComponent', () => {
  let component: PalletSettingComponent;
  let fixture: ComponentFixture<PalletSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PalletSettingComponent],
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
