export interface Message {
  id: string;
  driver: string;
  country: string;
  slic: string;
  location: string;
  route: string;
  fromTopic: string; //originating topic or center (maybe location ID)
  toTopic: string; //destination topic (driver topic or center topic)
  subject: string;
  body: string;
  messageCreationTimestamp: string;
  messageSentTimeStamp: string;
  messageRead: boolean;
  messageRecievedTimeStamp: string;
}
