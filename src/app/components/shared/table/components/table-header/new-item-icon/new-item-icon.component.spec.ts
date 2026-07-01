import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { NewItemIconComponent } from './new-item-icon.component';

describe('NewItemIconComponent', () => {
  let component: NewItemIconComponent;
  let fixture: ComponentFixture<NewItemIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewItemIconComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NewItemIconComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clickAddItem', () => {
    it('should emit event on clicking add item', () => {
      const addItemSpy = spyOn(component.addItem, 'emit');
      component.clickAddItem();
      expect(addItemSpy).toHaveBeenCalled();
    });
  });
});
