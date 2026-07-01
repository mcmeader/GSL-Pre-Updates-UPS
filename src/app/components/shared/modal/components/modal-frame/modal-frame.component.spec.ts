import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalFrameComponent } from './modal-frame.component';

describe('ModalFrameComponent', () => {
  let component: ModalFrameComponent;
  let fixture: ComponentFixture<ModalFrameComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalFrameComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ModalFrameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clickExit', () => {
    it('should emit on click', () => {
      const emitSpy = spyOn(component.emitExit, 'emit');
      component.clickExit();
      expect(emitSpy).toHaveBeenCalled();
    });
  });

  describe('clickAccept', () => {
    it('should emit on Accept', () => {
      const emitSpy = spyOn(component.emitRightClick, 'emit');
      component.clickRight();
      expect(emitSpy).toHaveBeenCalled();
    });
  });
});
