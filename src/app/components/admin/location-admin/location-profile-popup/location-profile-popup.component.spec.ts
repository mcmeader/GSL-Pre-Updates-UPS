import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationProfilePopupComponent } from './location-profile-popup.component';
import { ProfileBundle } from './location-profile.model';
describe('LocationProfilePopupComponent', () => {
  let component: LocationProfilePopupComponent;
  let fixture: ComponentFixture<LocationProfilePopupComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationProfilePopupComponent],
      imports: [],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LocationProfilePopupComponent);
    component = fixture.componentInstance;
    component.data = {
      profile: MOCK_LOCATION_PROFILE,
      edit: false,
    } as ProfileBundle;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // it('change tab', () => {
  //   component.onSubmitClicked({ data: {}, tab: TABS.ADDRESS } as SwitchTabData);
  //   expect(component.currentTab).toBe(TABS.ADDRESS);
  // });
  describe('close', () => {});
  // describe('onFormChange', () => {
  //   it('should check form status', () => {
  //     component.onFormChange(true);
  //     expect(component.formDirty).toBeTrue();
  //   });
  // });
  // describe('onTabSelected', () => {
  //   it('should check current tab', () => {
  //     component.data = {
  //       edit: true,
  //       profile: {},
  //     } as ProfileBundle;
  //     component.formDirty = false;
  //     component.onTabSelected({
  //       detail: { value: TABS.GROUP },
  //     } as unknown as IonSegmentCustomEvent<SegmentChangeEventDetail>);
  //     expect(component.currentTab).toBe(TABS.GROUP);
  //   });
  // });
});
