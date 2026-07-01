import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EdiSettingComponent } from './edi-setting.component';
import { FormGroup, FormControl } from '@angular/forms';

describe('EdiSettingComponent', () => {
  let component: EdiSettingComponent;
  let fixture: ComponentFixture<EdiSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EdiSettingComponent],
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
