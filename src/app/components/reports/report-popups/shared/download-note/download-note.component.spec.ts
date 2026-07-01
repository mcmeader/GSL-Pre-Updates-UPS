import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { DownloadNoteComponent } from './download-note.component';

describe('DownloadNoteComponent', () => {
  let component: DownloadNoteComponent;
  let fixture: ComponentFixture<DownloadNoteComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DownloadNoteComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DownloadNoteComponent);
    component = fixture.componentInstance;
    component.numRows = '2,000';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should properly set display text based on numRows passed in', () => {
      component.ngOnInit();
      expect(component.displayedText).toEqual(
        'Note: This report displays a maximum of 2,000 rows only.',
      );
    });
  });
});
