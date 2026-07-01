export interface FileUploadResponse {
  acceptedBuildingScans: number;
  acceptedPackages: number;
  acceptedStops: number;
  rejectedStops: number;
  rejectedBuildingScans: number;
  rejectedPackages: number;
  totalNumberOfItems: number;
  invalidLines: number;
  message: string[];
}
