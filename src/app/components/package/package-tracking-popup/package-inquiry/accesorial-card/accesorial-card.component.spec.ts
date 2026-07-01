import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccesorialCardComponent } from './accesorial-card.component';

describe('AccesorialCardComponent', () => {
  let component: AccesorialCardComponent;
  let fixture: ComponentFixture<AccesorialCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccesorialCardComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AccesorialCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
