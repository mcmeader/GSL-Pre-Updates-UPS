import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PdfReportGeneratorComponent } from './pdf-report-generator.component';

describe('PdfReportGeneratorComponent', () => {
  let component: PdfReportGeneratorComponent<string[]>;
  let fixture: ComponentFixture<PdfReportGeneratorComponent<string[]>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PdfReportGeneratorComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PdfReportGeneratorComponent<string[]>);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
