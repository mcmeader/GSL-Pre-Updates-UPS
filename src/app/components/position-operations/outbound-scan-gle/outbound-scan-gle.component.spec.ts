import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutboundScanGleComponent } from './outbound-scan-gle.component';

describe('OutboundScanGleComponent', () => {
  let component: OutboundScanGleComponent;
  let fixture: ComponentFixture<OutboundScanGleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OutboundScanGleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(OutboundScanGleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
