import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { of } from 'rxjs';
import { CvisSwapService } from '../../core/service/cvis-swap.service';
import { CvisSwapComponent } from './cvis-swap.component';

describe('CvisSwapComponent', () => {
  let component: CvisSwapComponent;
  let fixture: ComponentFixture<CvisSwapComponent>;
  let cvisSwapService: MockedObject<CvisSwapService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    ) as MockedObject<CvisSwapService>;
    cvisSwapService.getCvisSwap.mockReturnValue(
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
