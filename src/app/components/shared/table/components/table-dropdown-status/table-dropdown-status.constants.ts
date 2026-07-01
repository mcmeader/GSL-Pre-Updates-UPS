import type { Items } from '@common-models/items.model';
import { STATUS_OPTIONS } from '../../../shared-constants';

export const IDO_ICONS: Items[] = [
  { id: STATUS_OPTIONS.ACTIVE, src: 'assets/check-circle.svg', selected: true },
  { id: STATUS_OPTIONS.DEACTIVATED, src: 'assets/cancel.svg', selected: true },
];

export const IDO_ICONS_WITH_WARNING: Items[] = [
  { id: STATUS_OPTIONS.ACTIVE, src: 'assets/check-circle.svg', selected: true },
  { id: STATUS_OPTIONS.SUSPENDED, src: 'assets/yield.svg', selected: true },
  { id: STATUS_OPTIONS.DEACTIVATED, src: 'assets/cancel.svg', selected: true },
];
