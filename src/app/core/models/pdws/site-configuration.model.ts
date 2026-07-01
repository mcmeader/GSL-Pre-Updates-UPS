import { PackageMeasurement } from '../../enums/pdws/package-measurement.enum';
import { SiteType } from '../../enums/pdws/site-type.enum';

export interface SiteConfiguration {
  locationId: string;
  siteTypeList: SiteType[];
  siteType: SiteType;
  siteName: string;
  slic: string;
  country: string;
  region: string;
  district: string;
  maxPackageLength: string;
  packageMeasurement: PackageMeasurement;
  packageMeasurementList: PackageMeasurement[];
  testLengthTolerance: string;
  testWidthTolerance: string;
  testHeightTolerance: string;
  testWeightTolerance: string;
  scanLengthTolerance: string;
  scanWidthTolerance: string;
  scanHeightTolerance: string;
  scanWeightTolerance: string;
  scannerDetailsList: ScannerDetails[];
}

export interface ScannerDetails {
  code: string;
  scannerId: string;
  description: string;
  sorterId: string;
}

export interface GetSiteConfigurationResponse {
  code: number;
  status: string;
  response: SiteConfiguration;
}

export interface SubmitSiteConfigurationResponse {
  code: 200;
  status: string;
  response: string;
}

export interface SubmitSiteConfigurationRequest {
  locationId: string;
  siteType: SiteType;
  maxPackageLength: string;
  packageMeasurement: PackageMeasurement;
  testLengthTolerance: string;
  testWidthTolerance: string;
  testHeightTolerance: string;
  testWeightTolerance: string;
  scanLengthTolerance: string;
  scanWidthTolerance: string;
  scanHeightTolerance: string;
  scanWeightTolerance: string;
}
