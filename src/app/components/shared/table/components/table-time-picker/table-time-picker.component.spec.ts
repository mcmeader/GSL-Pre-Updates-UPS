import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputChangeEventDetail } from '@ionic/angular';
import { BehaviorSubject } from 'rxjs';
import { TableTimePickerComponent } from './table-time-picker.component';

describe('TableTimePickerComponent', () => {
  let component: TableTimePickerComponent;
  let fixture: ComponentFixture<TableTimePickerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TableTimePickerComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TableTimePickerComponent);
    component = fixture.componentInstance;
    component.resetData = new BehaviorSubject(false);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('modal changed', () => {
    it('should emit the changed value', () => {
      const event = 'test' as unknown as CustomEvent<InputChangeEventDetail>;
      const emitSpy = spyOn(component.emitChange, 'emit');
      component.onModelChange(event);
      expect(emitSpy).toHaveBeenCalledWith(event);
    });
  });
});
