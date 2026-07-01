import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TravelSectionComponent } from './travel-section.component';

describe('TravelSectionComponent', () => {
  let component: TravelSectionComponent;
  let fixture: ComponentFixture<TravelSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TravelSectionComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TravelSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
