export type FindInstancesResponse = {
  error: null;
  token: null;
  statusVersion: number;
  statusCode: "succeeded";
  percentProgress: null;
  statusText: null;
  logOutput: null;
  result: Instance[];
};

export type Instance = {
  instanceID: string;
  alias: string;
  displayName: string;
  instanceHost: string;
  startMode: string;
  processID: number;
  status: string;
  startStopError: null;
};

export type CreateLicenseRequestResponse = {
  error: null;
  token: null;
  statusVersion: number;
  statusCode: "succeeded" | "running";
  percentProgress: null;
  statusText: null;
  logOutput: null;
  result: LicenseRequest;
};

export type LicenseRequest = {
  productKey: string;
  productVersion: string;
  timestamp: string;
  machineName: string;
  configuredInstances: number;
  configuredInstanceHosts: number;
  configuredClientAccessServers: number;
  instanceData: InstanceData[];
};

export type InstanceData = {
  id: string;
  usedLicenseCount: number;
  activeUserCount: number;
};
