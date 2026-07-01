import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndOutboundScanGleComponent } from './end-outbound-scan-gle.component';

describe('EndOutboundScanGleComponent', () => {
  let component: EndOutboundScanGleComponent;
  let fixture: ComponentFixture<EndOutboundScanGleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EndOutboundScanGleComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EndOutboundScanGleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
