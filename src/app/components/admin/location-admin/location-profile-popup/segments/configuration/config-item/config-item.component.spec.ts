import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FormControl, FormGroup } from '@angular/forms';
import { ConfigItemComponent } from './config-item.component';
import type { ConfigObject } from './config-item.model';

describe('ConfigItemComponent', () => {
  let component: ConfigItemComponent;
  let fixture: ComponentFixture<ConfigItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfigItemComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigItemComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      label: new FormControl(''),
      control: new FormControl(''),
      hasTooltip: new FormControl(false),
      tooltipText: new FormControl(''),
      isExpandable: new FormControl(false),
      expanded: new FormControl(false),
      expandableIndex: new FormControl(null),
    });
    component.inputData = { control: 'hasTooltip' } as ConfigObject;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
