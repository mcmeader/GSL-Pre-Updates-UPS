import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { FileUploadResultsComponent } from './file-upload-results.component';

describe('FileUploadResultsComponent', () => {
  let component: FileUploadResultsComponent;
  let fixture: ComponentFixture<FileUploadResultsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileUploadResultsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FileUploadResultsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
