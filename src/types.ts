export type Error = {
  message: string;
  details: string;
};

export type BaseResponse<T> = {
  error: null | Error;
  token: null | string;
  statusVersion: number;
  statusCode: "succeeded" | "running" | "failed";
  percentProgress: null | number;
  statusText: null | string;
  logOutput: null | string;
  result: null | T;
};

export type GetInstancesResponse = BaseResponse<Instance[]>;
export type CreateLicenseRequestResponse = BaseResponse<LicenseRequest>;
export type GetInstanceStatisticsResponse = BaseResponse<InstanceStatistics>;
export type GetFolderStatisticsResponse = BaseResponse<FolderStatistics[]>;
export type GetChildFoldersResponse = BaseResponse<{
  hasChildFolders: boolean;
  childFolders: ChildFolder[];
}>;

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

export type InstanceData = {
  id: string;
  usedLicenseCount: number;
  activeUserCount: number;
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

export type InstanceStatistics = {
  totalSizeMB: number;
  databaseFileSizeMB: number;
  contentFileSizeMB: number;
  indexFileSizeMB: number;
  numberOfMessages: number;
};

export type FolderStatistics = {
  folder: string;
  count: number;
  size: number;
};

export type ChildFolder = {
  name: string;
  fullName: string;
  hasChildFolders: boolean;
};
