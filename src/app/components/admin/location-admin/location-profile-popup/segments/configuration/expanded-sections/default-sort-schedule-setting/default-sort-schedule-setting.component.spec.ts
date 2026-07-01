import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DefaultSortScheduleSettingComponent } from './default-sort-schedule-setting.component';
import { FormControl, FormGroup } from '@angular/forms';

describe('DefaultSortScheduleSettingComponent', () => {
  let component: DefaultSortScheduleSettingComponent;
  let fixture: ComponentFixture<DefaultSortScheduleSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DefaultSortScheduleSettingComponent],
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
