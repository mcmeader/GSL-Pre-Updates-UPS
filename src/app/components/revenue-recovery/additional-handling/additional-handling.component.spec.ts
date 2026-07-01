import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdditionalHandlingComponent } from './additional-handling.component';

describe('AdditionalHandling', () => {
  let component: AdditionalHandlingComponent;
  let fixture: ComponentFixture<AdditionalHandlingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdditionalHandlingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AdditionalHandlingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
