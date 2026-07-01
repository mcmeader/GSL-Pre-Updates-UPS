import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InputChangeEventDetail, IonInput } from '@ionic/angular/standalone';
import { HeaderSearchComponent } from './header-search.component';

describe('HeaderSearchComponent', () => {
  let component: HeaderSearchComponent;
  let fixture: ComponentFixture<HeaderSearchComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderSearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(HeaderSearchComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clearSearch', () => {
    it('should clear input value when clicking clear', () => {
      component.input = { value: 'test' } as IonInput;
      component.clearSearch();
      expect(component.input.value).toEqual('');
    });
  });

  describe('sendTextChange', () => {
    it('should emit searched text event on text change', () => {
      const searchSpy = spyOn(component.emitTextChange, 'emit');
      const event = 'test' as unknown as CustomEvent<InputChangeEventDetail>;
      component.sendTextChange(event);
      expect(searchSpy).toHaveBeenCalledWith(event);
    });
  });
});
