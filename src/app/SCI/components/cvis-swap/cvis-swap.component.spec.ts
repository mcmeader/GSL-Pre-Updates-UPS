import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CvisSwapComponent } from './cvis-swap.component';
import { CvisSwapService } from '../../core/services/cvis-swap.service';
import { of } from 'rxjs';

describe('CvisSwapComponent', () => {
  let component: CvisSwapComponent;
  let fixture: ComponentFixture<CvisSwapComponent>;
  let cvisSwapService: jasmine.SpyObj<CvisSwapService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvisSwapComponent],
      providers: [
        {
          provide: CvisSwapService,
          useValue: jasmine.createSpyObj(CvisSwapService, ['getCvisSwap']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CvisSwapComponent);
    component = fixture.componentInstance;
    cvisSwapService = TestBed.inject(
      CvisSwapService,
    ) as jasmine.SpyObj<CvisSwapService>;
    cvisSwapService.getCvisSwap.and.returnValue(
      of({
        code: 200,
        status: 'ok',
        response: {
          listOfCvisSwap: [],
        },
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
