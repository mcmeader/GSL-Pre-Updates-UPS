import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutboundScanGleModalComponent } from './outbound-scan-gle-modal.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { OutboundGLEService } from 'src/app/core/services/position-operations/outbound-gle/outbound-gle.service';
import { FormBuilder } from '@angular/forms';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('OutboundScanGleModalComponent', () => {
  let component: OutboundScanGleModalComponent;
  let fixture: ComponentFixture<OutboundScanGleModalComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OutboundScanGleModalComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            activeCarryOverLoad: {
              sortDate: new Date(),
            },
          },
        },
        {
          provide: OutboundGLEService,
          useValue: jasmine.createSpyObj(OutboundGLEService, [
            'getGleLoads',
            'openNewUlo',
          ]),
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OutboundScanGleModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
