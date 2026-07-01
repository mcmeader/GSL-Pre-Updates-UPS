import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { EnterServiceLevelComponent } from './enter-service-level.component';

describe('EnterServiceLevelComponent', () => {
  let component: EnterServiceLevelComponent;
  let fixture: ComponentFixture<EnterServiceLevelComponent>;
  let exceptionSpy: jasmine.SpyObj<ExceptionsScreenService>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<EnterServiceLevelComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnterServiceLevelComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialogRef<EnterServiceLevelComponent>,
          useValue: jasmine.createSpyObj(
            MatDialogRef<EnterServiceLevelComponent>,
            ['close'],
          ),
        },
        {
          provide: ExceptionsScreenService,
          useValue: jasmine.createSpyObj(ExceptionsScreenService, [
            'getServiceLevels',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterServiceLevelComponent);
    component = fixture.componentInstance;

    exceptionSpy = TestBed.inject(
      ExceptionsScreenService,
    ) as jasmine.SpyObj<ExceptionsScreenService>;

    exceptionSpy.getServiceLevels.and.returnValue(
      of({
        response: {
          serviceTypes: [
            { serviceType: 'test2', code: 'test2' },
            { serviceType: 'test1', code: 'test1' },
          ],
        },
      }),
    );

    dialogRefSpy = TestBed.inject(
      MatDialogRef<EnterServiceLevelComponent>,
    ) as jasmine.SpyObj<MatDialogRef<EnterServiceLevelComponent>>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set service form and options', () => {
      component.serviceForm = new FormGroup([]);

      component.ngOnInit();

      expect(component.serviceForm.value).toEqual({ serviceLevel: null });
      expect(component.serviceLevelOptions).toEqual([
        { label: 'test1', value: 'test1' },
        { label: 'test2', value: 'test2' },
      ]);
    });
  });

  describe('rightClick', () => {
    it('should close the popup with the selected service level', () => {
      component.serviceForm.setValue({ serviceLevel: 'test1' });

      component.rightClick();

      expect(dialogRefSpy.close).toHaveBeenCalledWith('test1');
    });
  });
});
