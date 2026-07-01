import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { EditMessageModalComponent } from './edit-message-modal.component';
import { HomeMessageService } from 'src/app/core/services/home/home-message.service';
import {
  MessageModalInput,
  MESSAGE_TYPE,
} from 'src/app/core/models/home/message.model';

class MatDialogRefStub<T = any> {
  close = jasmine.createSpy('close');
}
class MatDialogStub {
  closeAll = jasmine.createSpy('closeAll');
}
class HomeMessageServiceStub {
  addNewMessage = jasmine.createSpy('addNewMessage').and.returnValue(of({}));
  editMessage = jasmine.createSpy('editMessage').and.returnValue(of({}));
}

describe('EditMessageModalComponent (shallow)', () => {
  let component: EditMessageModalComponent;
  let fixture: ComponentFixture<EditMessageModalComponent>;
  let dialog: MatDialogStub;
  let dialogRef: MatDialogRefStub;
  let homeService: HomeMessageServiceStub;

  const baseStart = new Date(2024, 0, 1, 8, 30);
  const baseEnd = new Date(2024, 0, 1, 17, 15);

  const inputDataAdd: MessageModalInput = {
    edit: false,
    data: {
      id: null,
      header: 'Info header',
      body: 'Body content',
      displayType: MESSAGE_TYPE.INFO,
      start: baseStart,
      end: baseEnd,
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditMessageModalComponent, FormsModule, ReactiveFormsModule],
      providers: [
        { provide: MAT_DIALOG_DATA, useValue: inputDataAdd },
        { provide: MatDialogRef, useClass: MatDialogRefStub },
        { provide: MatDialog, useClass: MatDialogStub },
        { provide: HomeMessageService, useClass: HomeMessageServiceStub },
      ],
      schemas: [NO_ERRORS_SCHEMA],
    })
      .overrideComponent(EditMessageModalComponent, {
        set: {
          template: `
          <form [formGroup]="messageForm">
            <input formControlName="headerText" />
            <input formControlName="bodyText" />
            <input formControlName="startTime" />
            <input formControlName="endTime" />
            <button id="save" (click)="clickSave()">Save</button>
            <button id="exit" (click)="clickExit()">Exit</button>
          </form>
        `,
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(EditMessageModalComponent);
    component = fixture.componentInstance;
    dialogRef = TestBed.inject(MatDialogRef) as unknown as MatDialogRefStub;
    dialog = TestBed.inject(MatDialog) as unknown as MatDialogStub;
    homeService = TestBed.inject(
      HomeMessageService,
    ) as unknown as HomeMessageServiceStub;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init editors and destroy them on ngOnDestroy', () => {
    expect(component.headerEditor).toBeTruthy();
    expect(component.bodyEditor).toBeTruthy();

    const hd = spyOn(component.headerEditor, 'destroy').and.callThrough();
    const bd = spyOn(component.bodyEditor, 'destroy').and.callThrough();

    component.ngOnDestroy();
    expect(hd).toHaveBeenCalled();
    expect(bd).toHaveBeenCalled();
  });

  it('clickExit should call dialog.closeAll', () => {
    component.clickExit();
    expect(dialog.closeAll).toHaveBeenCalled();
  });

  it('clickSave (add) should call service and close dialog', fakeAsync(() => {
    component.clickSave();
    tick();
    expect(homeService.addNewMessage).toHaveBeenCalled();
    expect(dialogRef.close).toHaveBeenCalledWith(true);
  }));
});
