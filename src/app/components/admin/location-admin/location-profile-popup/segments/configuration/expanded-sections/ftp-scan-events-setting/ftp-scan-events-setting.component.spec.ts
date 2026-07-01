import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FtpScanEventsSettingComponent } from './ftp-scan-events-setting.component';
import { FormGroup, FormControl, FormArray } from '@angular/forms';

describe('FtpScanEventsSettingComponent', () => {
  let component: FtpScanEventsSettingComponent;
  let fixture: ComponentFixture<FtpScanEventsSettingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FtpScanEventsSettingComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(FtpScanEventsSettingComponent);
    component = fixture.componentInstance;
    component.form = new FormGroup({
      ftpEvents: new FormArray([
        new FormGroup({
          id: new FormControl(0),
          locationId: new FormControl(0),
          isftps: new FormControl(false),
          isSecureftp: new FormControl(false),
          hostName: new FormControl(''),
          directory: new FormControl(''),
          userName: new FormControl(''),
          password: new FormControl(''),
          sftpPortnum: new FormControl(''),
        }),
      ]),
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
