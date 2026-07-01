import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { EditableActionCellComponent } from './editable-action-cell.component';

describe('EditableActionCellComponent', () => {
  let component: EditableActionCellComponent;
  let fixture: ComponentFixture<EditableActionCellComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditableActionCellComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(EditableActionCellComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
