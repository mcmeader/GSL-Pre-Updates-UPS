import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { EdiSettingComponent } from './edi-setting.component';

describe('EdiSettingComponent', () => {
  let component: EdiSettingComponent;
  let fixture: ComponentFixture<EdiSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EdiSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EdiSettingComponent);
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
