import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { EditMessageModalComponent } from './edit-message-modal.component';

describe('EditMessageModalComponent', () => {
  let component: EditMessageModalComponent;
  let fixture: ComponentFixture<EditMessageModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditMessageModalComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EditMessageModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
