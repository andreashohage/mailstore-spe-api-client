export type GetInstancesResponse = {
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

export type FindArchivesResponse = {};

export type InstanceStatistics = {
  totalSizeMB: number;
  databaseFileSizeMB: number;
  contentFileSizeMB: number;
  indexFileSizeMB: number;
  numberOfMessages: number;
};

export type GetInstanceStatisticsResponse = {
  error: null;
  token: null;
  statusVersion: number;
  statusCode: "succeeded" | "running";
  percentProgress: null;
  statusText: null;
  logOutput: null;
  result: InstanceStatistics;
};

export type FolderStatistics = {
  folder: string;
  count: number;
  size: number;
};

export type GetFolderStatisticsResponse = {
  error: null;
  token: null;
  statusVersion: number;
  statusCode: "succeeded" | "running";
  percentProgress: null;
  statusText: null;
  logOutput: null;
  result: FolderStatistics[];
};

export type ChildFolder = {
  name: string;
  fullName: string;
  hasChildFolders: boolean;
};

export type GetChildFoldersResponse = {
  error: null;
  token: null;
  statusVersion: number;
  statusCode: "succeeded";
  percentProgress: null;
  statusText: null;
  logOutput: null;
  result: {
    hasChildFolders: boolean;
    childFolders: ChildFolder[];
  };
};
