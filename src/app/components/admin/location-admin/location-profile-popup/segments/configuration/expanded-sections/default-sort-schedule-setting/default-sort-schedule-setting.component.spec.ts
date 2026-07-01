import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { DefaultSortScheduleSettingComponent } from './default-sort-schedule-setting.component';

describe('DefaultSortScheduleSettingComponent', () => {
  let component: DefaultSortScheduleSettingComponent;
  let fixture: ComponentFixture<DefaultSortScheduleSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultSortScheduleSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(DefaultSortScheduleSettingComponent);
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
