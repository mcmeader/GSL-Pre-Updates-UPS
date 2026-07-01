import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MessagingComponent } from './messaging.component';
describe('MessagingComponent', () => {
  let component: MessagingComponent;
  let fixture: ComponentFixture<MessagingComponent>;
  const MOCK_MESSAGE = {
    version: 'V123HD',
    route: 'Route 033',
    time: '12:45 PM',
    subject: 'Need to complete these',
    message:
      'Hey! Please finish this task. This is needed by tomorrow before the server is down',
    isWarning: false,
    priority: 'LOW',
    flagType: 'fill',
  };
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [MessagingComponent],
    }).compileComponents();
    fixture = TestBed.createComponent(MessagingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should have message', () => {
    expect(component.messageList.length).toBe(5);
  });
  describe('changeMessage', () => {
    it('should change message', () => {
      const selectedMessage = {
        ...MOCK_MESSAGE,
        index: 0,
      };
      component.changeMessage(MOCK_MESSAGE, 0);
      expect(component.selectedMessage).toEqual(selectedMessage);
      expect(component.isNew).toBeFalse();
      expect(component.createNewMessage).toBeNull();
    });
  });
  describe('newMessage', () => {
    it('should display new message screen', () => {
      component.newMessage();
      expect(component.isNew).toBeTrue();
      expect(component.createNewMessage).toBeNull();
    });
  });
  describe('sendMessage', () => {
    it('should send message', () => {
      component.sendMessage();
      expect(component.messageText).toBe('');
      expect(component.isResponseRequired).toBeFalse();
    });
  });
});
