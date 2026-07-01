import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EdiSwapComponent } from './edi-swap.component';
import { of } from 'rxjs';
import { EdiSwapService } from '../../core/services/edi-swap.service';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

describe('EdiSwapComponent', () => {
  let component: EdiSwapComponent;
  let fixture: ComponentFixture<EdiSwapComponent>;
  let ediSwapService: jasmine.SpyObj<EdiSwapService>;

  beforeEach(async () => {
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
    ) as jasmine.SpyObj<EdiSwapService>;
    ediSwapService.getEdiSwap.and.returnValue(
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
