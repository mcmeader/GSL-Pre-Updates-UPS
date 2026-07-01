import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormArray, FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationProfile } from 'src/app/core/models/admin/location-admin.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ConfigurationComponent } from './configuration.component';

describe('ConfigurationComponent', () => {
  let component: ConfigurationComponent;
  let fixture: ComponentFixture<ConfigurationComponent>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  // const scanEvent: FtpScanEvent = {
  //   id: 0,
  //   locationId: 123,
  //   isSecureftp: true,
  //   hostName: 'localhost',
  //   directory: '/uploads',
  //   userName: 'user',
  //   password: 'password',
  //   sftpPortnum: '21',
  // };
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfigurationComponent],
      imports: [],
      providers: [
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'updateLocation',
            'setProfileState$',
          ]),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfigurationComponent);
    component = fixture.componentInstance;
    // component.locationItem = MOCK_LOCATION_PROFILE;
    // component.edit = true;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.updateLocation.and.returnValue(
      of({
        code: 200,
        status: 'Success',
        response: {} as LocationProfile,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // describe('initForm', () => {
  //   it('should initialize form', () => {
  //     component.ngOnInit();
  //     expect(component.configurationForm).toBeTruthy();
  //   });
  // });

  // describe('dayUp', () => {
  //   it('should call dayUp method and increase day ', () => {
  //     component.dayUp();
  //     const ctrl = component.configurationForm.get('dataRetentionDays');
  //     expect(ctrl?.value).toBe(5);
  //   });
  // });
  // describe('dayDown', () => {
  //   it('should call dayDown method and decrease day ', () => {
  //     component.dayDown();
  //     const ctrl = component.configurationForm.get('dataRetentionDays');
  //     expect(ctrl?.value).toBe(3);
  //   });
  // });

  // it('should create a FormGroup with the provided ScanEvent', () => {
  //   const formGroup = component.ftpScanFormGroup(scanEvent);

  //   expect(formGroup.value).toEqual(scanEvent);
  // });

  // it('should return the FormArray from configurationForm', () => {
  //   const formArray = component.ftpScanRowFormArr;
  //   expect(formArray).toBeInstanceOf(FormArray);
  // });

  // it('should add a new ftpScanRow to the FormArray', () => {
  //   component.addFtpScanRow();

  //   expect(component.ftpScanRowFormArr.length).toBe(3);
  //   // TODO: improve this so the model reflects recent changes
  //   // expect(component.ftpScanRowFormArr.at(0).value).toEqual({
  //   //   secureFtp: true,
  //   //   hostName: 'testHost',
  //   //   directory: 'c:/test',
  //   //   userName: 'user1',
  //   //   password: 'notAGood1',
  //   //   portNumber: '9001',
  //   // });
  // });

  // it('should delete a ftpScanRow from the FormArray by index', () => {
  //   component.addFtpScanRow();
  //   expect(component.ftpScanRowFormArr.length).toBe(3);
  //   component.deleteFtpScanRow(0);
  //   expect(component.ftpScanRowFormArr.length).toBe(2);
  // });
});
