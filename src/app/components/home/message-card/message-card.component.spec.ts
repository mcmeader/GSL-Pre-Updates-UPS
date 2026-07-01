import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { MESSAGE_TYPE } from 'src/app/core/models/home/message.model';
import { HomeMessageService } from 'src/app/core/services/home/home-message.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BUTTON_CLICK } from '../../shared/modal/warning-modal/warning-modal.constants';
import { MessageCardComponent } from './message-card.component';

// ---- Test Doubles ----
class MatDialogStub {
  open = jasmine.createSpy('open').and.callFake((_comp, _config) => {
    return { afterClosed: () => of(true) };
  });
}

class HomeMessageServiceStub {
  deleteMessage = jasmine
    .createSpy('deleteMessage')
    .and.returnValue(of({ success: true }));
}

class CommonUtilsStub {
  openWarningModal = jasmine
    .createSpy('openWarningModal')
    .and.callFake((_cfg) => {
      return { afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }) };
    });
}

describe('MessageCardComponent', () => {
  let fixture: ComponentFixture<MessageCardComponent>;
  let component: MessageCardComponent;

  let dialog: MatDialogStub;
  let homeService: HomeMessageServiceStub;
  let commonUtils: CommonUtilsStub;

  const mockMessage = {
    id: 123,
    header: 'Mock Header',
    body: 'Mock Body',
    displayType: MESSAGE_TYPE.INFO,
    start: new Date(2024, 0, 1, 9, 0),
    end: new Date(2024, 0, 1, 17, 0),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageCardComponent], // standalone component
      providers: [
        { provide: MatDialog, useClass: MatDialogStub },
        { provide: HomeMessageService, useClass: HomeMessageServiceStub },
        { provide: CommonUtils, useClass: CommonUtilsStub },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MessageCardComponent);
    component = fixture.componentInstance;

    dialog = TestBed.inject(MatDialog) as unknown as MatDialogStub;
    homeService = TestBed.inject(
      HomeMessageService,
    ) as unknown as HomeMessageServiceStub;
    commonUtils = TestBed.inject(CommonUtils) as unknown as CommonUtilsStub;

    // Set required signal inputs BEFORE first detectChanges
    // We'll use index=1 to ensure class-based indexing is exercised
    fixture.componentRef.setInput('index', 1);
    fixture.componentRef.setInput('messageInput', mockMessage as any);
    fixture.componentRef.setInput('canSeeButtons', true);

    // Prepare the DOM elements used by ngAfterViewInit:
    // create at least 2 elements so index 1 is valid
    const headerEl0 = document.createElement('div');
    headerEl0.className = 'header-text';
    const headerEl1 = document.createElement('div');
    headerEl1.className = 'header-text';
    const bodyEl0 = document.createElement('div');
    bodyEl0.className = 'body-text';
    const bodyEl1 = document.createElement('div');
    bodyEl1.className = 'body-text';
    document.body.appendChild(headerEl0);
    document.body.appendChild(headerEl1);
    document.body.appendChild(bodyEl0);
    document.body.appendChild(bodyEl1);

    fixture.detectChanges(); // triggers ngOnInit + ngAfterViewInit
  });

  afterEach(() => {
    // Clean up the artificial DOM nodes we appended
    document.querySelectorAll('.header-text').forEach((el) => el.remove());
    document.querySelectorAll('.body-text').forEach((el) => el.remove());
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngAfterViewInit', () => {
    it('should write header and body into DOM elements at the given index', () => {
      // Since we used index=1, assert element [1] was populated
      const headerEls = document.getElementsByClassName('header-text');
      const bodyEls = document.getElementsByClassName('body-text');

      expect(headerEls.length).toBeGreaterThan(1);
      expect(bodyEls.length).toBeGreaterThan(1);

      expect((headerEls[1] as HTMLElement).innerHTML).toBe('Mock Header');
      expect((bodyEls[1] as HTMLElement).innerHTML).toBe('Mock Body');
    });

    it('should be robust if inputs change and detectChanges runs again', () => {
      // Update inputs and force another detectChanges
      const newMessage = { ...mockMessage, header: 'New H', body: 'New B' };
      fixture.componentRef.setInput('messageInput', newMessage as any);
      fixture.detectChanges(); // ngAfterViewInit won't re-run, but if your template uses bindings it's still safe

      // Note: ngAfterViewInit runs only once; manual re-invocation (if needed) could be tested:
      component.ngAfterViewInit();

      const headerEls = document.getElementsByClassName('header-text');
      const bodyEls = document.getElementsByClassName('body-text');

      expect((headerEls[1] as HTMLElement).innerHTML).toBe('New H');
      expect((bodyEls[1] as HTMLElement).innerHTML).toBe('New B');
    });
  });

  describe('clickEdit', () => {
    it('should open the edit modal with correct config and emit reload when dialog returns truthy', () => {
      const reloadSpy = jasmine.createSpy('reload');
      component.reload.subscribe(reloadSpy);

      component.clickEdit(mockMessage as any);

      expect(dialog.open).toHaveBeenCalled();
      const call = dialog.open.calls.mostRecent();
      const [, config] = call.args;

      expect(config.disableClose).toBeTrue();
      expect(config.width).toBe('32vw');
      expect(config.data).toEqual({ data: mockMessage, edit: true });

      // default stub returns afterClosed() -> of(true)
      expect(reloadSpy).toHaveBeenCalledTimes(1);
    });

    it('should not emit reload when dialog is closed with falsy', () => {
      // Reconfigure dialog.afterClosed() -> of(false)
      dialog.open.and.returnValue({ afterClosed: () => of(false) } as any);

      const reloadSpy = jasmine.createSpy('reload');
      component.reload.subscribe(reloadSpy);

      component.clickEdit(mockMessage as any);

      expect(dialog.open).toHaveBeenCalled();
      expect(reloadSpy).not.toHaveBeenCalled();
    });
  });

  describe('clickDelete', () => {
    it('should open warning modal and on ACCEPT call deleteMessage; emit reload when API returns truthy', () => {
      const reloadSpy = jasmine.createSpy('reload');
      component.reload.subscribe(reloadSpy);

      // default commonUtils stub returns ACCEPT, and homeService returns truthy
      component.clickDelete(mockMessage as any);

      expect(commonUtils.openWarningModal).toHaveBeenCalled();
      expect(homeService.deleteMessage).toHaveBeenCalledWith(mockMessage.id);

      expect(reloadSpy).toHaveBeenCalledTimes(1);
    });

    it('should open warning modal and on ACCEPT call deleteMessage but NOT emit when API returns falsy', () => {
      const reloadSpy = jasmine.createSpy('reload');
      component.reload.subscribe(reloadSpy);

      // Set deleteMessage to return a falsy value (filtered by the component’s truthy check)
      homeService.deleteMessage.and.returnValue(of(null as any));

      component.clickDelete(mockMessage as any);

      expect(commonUtils.openWarningModal).toHaveBeenCalled();
      expect(homeService.deleteMessage).toHaveBeenCalledWith(mockMessage.id);

      expect(reloadSpy).not.toHaveBeenCalled();
    });

    it('should NOT call deleteMessage when user REJECTS the warning modal', () => {
      const reloadSpy = jasmine.createSpy('reload');
      component.reload.subscribe(reloadSpy);

      // Configure modal to return REJECT
      commonUtils.openWarningModal.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
      } as any);

      component.clickDelete(mockMessage as any);

      expect(commonUtils.openWarningModal).toHaveBeenCalled();
      expect(homeService.deleteMessage).not.toHaveBeenCalled();
      expect(reloadSpy).not.toHaveBeenCalled();
    });

    it('should build modal body text replacing %s with message header', () => {
      component.clickDelete(mockMessage as any);

      const cfg = commonUtils.openWarningModal.calls.mostRecent().args[0];
      // Body should have replaced %s with the header text
      expect(cfg.body).toContain(mockMessage.header);
      expect(cfg.header).toBeTruthy();
      expect(cfg.confirmButtonText).toBeTruthy();
      expect(cfg.rejectButtonText).toBeTruthy();
    });
  });
});
