import { OperationsSummaryStatus } from './operations-summary-status.model';

export interface OperationsSummaryDashboard {
  deliveryStops: OperationsSummaryStatus;
  deliveryVolume: OperationsSummaryStatus;
  pickupStops: OperationsSummaryStatus;
  pickupVolume: OperationsSummaryStatus;
}
