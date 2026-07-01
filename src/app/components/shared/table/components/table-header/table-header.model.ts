export interface HeaderInput {
  hasHeader: boolean;
  headerText?: string;
}

export interface RadioInput {
  hasRadioButton: boolean;
  firstOptionValue?: string;
  firstOptionName?: string;
  secondOptionValue?: string;
  secondOptionName?: string;
  radioHeader?: string;
  radioModel?: string;
}

export interface PaddingInput {
  hasCollapsedPadding: boolean;
  rightPadding?: number;
}

export interface AddAltItemInput {
  hasSingleAlternateAddItem: boolean;
  alternateAddItemSrc: string;
  alternateAddButtonText: string;
}

export interface IconInput {
  hasIcon: boolean;
  disabled: boolean;
}

export interface FileInput {
  hasInput: boolean;
  text: string;
}
