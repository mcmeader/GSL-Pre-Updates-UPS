export const MESSAGES = [
  {
    version: 'V123HD',
    route: 'Route 033',
    time: '12:45 PM',
    subject: 'Need to complete these',
    message:
      'Hey! Please finish this task. This is needed by tomorrow before the server is down',
    isWarning: false,
    priority: 'LOW',
    flagType: 'fill',
  },
  {
    version: 'V123HD',
    route: 'Route 033',
    time: '12:45 PM',
    subject: 'Need to complete these',
    message:
      'Hey! Please finish this task. This is needed by tomorrow before the server is down',
    isWarning: false,
    priority: 'LOW',
    flagType: 'outline',
  },
  {
    version: 'V123HD',
    route: 'Route 033',
    time: '12:45 PM',
    subject: 'Need to complete these',
    message:
      'Hey! Please finish this task. This is needed by tomorrow before the server is down',
    isWarning: false,
    priority: 'LOW',
    flagType: 'outline',
  },
  {
    version: 'V123HD',
    route: 'Route 033',
    time: '12:45 PM',
    subject: 'Need to complete these',
    message:
      'Hey! Please finish this task. This is needed by tomorrow before the server is down',
    isWarning: true,
    priority: 'LOW',
    flagType: 'outline',
  },
  {
    version: 'V123HD',
    route: 'Route 033',
    time: '12:45 PM',
    subject: 'Need to complete these',
    message:
      'Hey! Please finish this task. This is needed by tomorrow before the server is down',
    isWarning: true,
    priority: 'LOW',
    flagType: 'outline',
  },
];
export const MESSAGING_LABEL = {
  INBOX: $localize`Inbox`,
  NEW: $localize`New`,
  SEARCH_INBOX: $localize`Search Inbox`,
  FILTER: $localize`Filter`,
  SORT_BY: $localize`Sort by`,
  TO: $localize`To`,
  RECIPIENT: $localize`Recipient`,
  SUBJECT: $localize`Subject`,
  TYPE_MESSAGE: $localize`Type Message Here...`,
  ENTER_SUBJECT: $localize`Enter Subject`,
  RESPONSE: $localize`Response Required`,
  TIME_SORT_NEW_TO_OLD: $localize`Time - Newest to Oldest`,
  TIME_SORT_OLD_TO_NEW: $localize`Time - Oldest to Newest`,
};

export const RECIPIENT_LIST = [
  {
    label: 'V123HD - Route 033',
    value: 'V123HD - Route 033',
  },
  {
    label: 'V123HD - Route 054',
    value: 'V123HD - Route 054',
  },
  {
    label: 'MAKX90 - Route 192',
    value: 'MAKX90 - Route 192',
  },
  {
    label: 'MAKX90 - Route 192',
    value: 'MAKX90 - Route 192',
  },
  {
    label: 'F38HZA - Route 999',
    value: 'F38HZA - Route 999',
  },
  {
    label: 'F38HZA - Route 999',
    value: 'F38HZA - Route 999',
  },
];

export const SORT_BY_OPTIONS = [
  {
    label: MESSAGING_LABEL.TIME_SORT_NEW_TO_OLD,
    value: 'NewToOld',
  },
  {
    label: MESSAGING_LABEL.TIME_SORT_OLD_TO_NEW,
    value: 'OldToNew',
  },
];

export type Message = {
  version: string;
  route: string;
  time: Date | string;
  subject: string;
  message: string;
  isWarning: boolean;
  priority: string;
  flagType: string;
  index?: number;
};
