import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RtsAddressFormComponent } from './rts-address-form.component';
describe('RtsAddressFormComponent', () => {
  let component: RtsAddressFormComponent;
  let fixture: ComponentFixture<RtsAddressFormComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RtsAddressFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RtsAddressFormComponent);
    component = fixture.componentInstance;
    component.rtsFormGroup = new FormGroup({ test: new FormControl('') });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
