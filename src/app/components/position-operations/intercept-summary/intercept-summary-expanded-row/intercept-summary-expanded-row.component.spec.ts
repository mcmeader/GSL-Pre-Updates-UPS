import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { InterceptSummaryExpandedRowComponent } from './intercept-summary-expanded-row.component';

describe('InterceptSummaryExpandedRowComponent', () => {
  let component: InterceptSummaryExpandedRowComponent;
  let fixture: ComponentFixture<InterceptSummaryExpandedRowComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InterceptSummaryExpandedRowComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(InterceptSummaryExpandedRowComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
