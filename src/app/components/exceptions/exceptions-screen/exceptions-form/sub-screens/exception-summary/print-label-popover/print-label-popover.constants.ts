import { PrintLabel } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';

export enum LABELS {
  RTS = 'RTS',
  ADL = 'ADL',
  INF = 'INF',
  ICN = 'ICN',
}

export interface LabelOption {
  label: string;
  value: string;
  data?: PrintLabel;
  filename: string;
}

export interface ReturnOption {
  data: PrintLabel;
  filename: string;
}

export const RTS: LabelOption = {
  label: $localize`RTS Label`,
  value: LABELS.RTS,
  filename: $localize`RTS_LABEL`,
};

export const ADL: LabelOption = {
  label: $localize`Print Address Correction Label`,
  value: LABELS.ADL,
  filename: $localize`AddCorrLabel`,
};

export const INF: LabelOption = {
  label: $localize`Print Info Label`,
  value: LABELS.INF,
  filename: $localize`INFO_LABEL`,
};

export const ICN: LabelOption = {
  label: $localize`Print ICN Label`,
  value: LABELS.ICN,
  filename: $localize`ICN_LABEL`,
};
