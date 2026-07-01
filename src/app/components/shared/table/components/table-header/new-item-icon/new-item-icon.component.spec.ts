import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewItemIconComponent } from './new-item-icon.component';

describe('NewItemIconComponent', () => {
  let component: NewItemIconComponent;
  let fixture: ComponentFixture<NewItemIconComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewItemIconComponent],
    }).compileComponents();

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
