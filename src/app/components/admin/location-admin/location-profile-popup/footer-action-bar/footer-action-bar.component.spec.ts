import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/warning-modal/warning-modal.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { FooterActionBarComponent } from './footer-action-bar.component';

describe('FooterActionBarComponent', () => {
  let component: FooterActionBarComponent;
  let fixture: ComponentFixture<FooterActionBarComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FooterActionBarComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openWarningModal']),
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FooterActionBarComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<WarningModalComponent, unknown>);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call ngOnChanges and check btnEnabled', () => {
    const mockData = {
      btnEnabled: {
        previousValue: false,
        firstChange: false,
        currentValue: true,
        isFirstChange: () => false,
      },
    };
    component.ngOnChanges(mockData);
    expect(component.btnEnabled).toBeTrue();
  });
  describe('cancel', () => {
    it('should open warning modal with correct data', () => {
      component.cancel();
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: component.CONSTANTS.CANCEL_MODAL.HEADER,
        body: component.CONSTANTS.CANCEL_MODAL.BODY,
        confirmButtonText: component.CONSTANTS.CANCEL_MODAL.CONFIRM_BUTTON,
        rejectButtonText: component.CONSTANTS.CANCEL_MODAL.REJECT_BUTTON,
      });
    });
  });
});
