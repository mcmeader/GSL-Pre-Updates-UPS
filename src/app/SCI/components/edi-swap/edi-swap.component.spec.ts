import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { EdiSwapService } from '../../core/service/edi-swap.service';
import { EdiSwapComponent } from './edi-swap.component';

describe('EdiSwapComponent', () => {
  let component: EdiSwapComponent;
  let fixture: ComponentFixture<EdiSwapComponent>;
  let ediSwapService: MockedObject<EdiSwapService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [EdiSwapComponent],
      providers: [
        {
          provide: EdiSwapService,
          useValue: jasmine.createSpyObj(EdiSwapService, ['getEdiSwap']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EdiSwapComponent);
    component = fixture.componentInstance;
    ediSwapService = TestBed.inject(
      EdiSwapService,
    ) as MockedObject<EdiSwapService>;
    ediSwapService.getEdiSwap.mockReturnValue(
      of({
        code: 200,
        status: 'ok',
        response: {
          listOfEdiSwap: [],
        },
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
