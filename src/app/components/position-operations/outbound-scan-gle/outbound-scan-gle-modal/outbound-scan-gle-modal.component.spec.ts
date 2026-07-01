import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { OutboundGLEService } from '@services/position-operations/outbound-gle/outbound-gle.service';
import { OutboundScanGleModalComponent } from './outbound-scan-gle-modal.component';

describe('OutboundScanGleModalComponent', () => {
  let component: OutboundScanGleModalComponent;
  let fixture: ComponentFixture<OutboundScanGleModalComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [OutboundScanGleModalComponent],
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
