import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { RouteSummary } from 'src/app/core/models/operations/operations-summary.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { AddRouteComponent } from './add-route.component';

describe('AddRouteComponent', () => {
  let component: AddRouteComponent;
  let fixture: ComponentFixture<AddRouteComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<AddRouteComponent>>;

  const operationSummaryModel: RouteSummary = {
    route: '123',
  } as RouteSummary;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddRouteComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: operationSummaryModel,
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddRouteComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<AddRouteComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onAccept', () => {
    it('should accept the details on submit', () => {
      component.onAccept();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('onClose', () => {
    it('should close the details on close', () => {
      component.onClose();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });
});
