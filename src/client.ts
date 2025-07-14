import { type $Fetch, ofetch } from "ofetch";
import { encodeBase64 } from "@std/encoding/base64";
import type {
  CreateLicenseRequestResponse,
  GetChildFoldersResponse,
  GetFolderStatisticsResponse,
  GetInstancesResponse,
  GetInstanceStatisticsResponse,
} from "./types.ts";

export class MailStoreSPEApiClient {
  private fetch: $Fetch;

  constructor(baseURL: string, username: string, password: string) {
    this.fetch = ofetch.create({
      baseURL: `${baseURL}/api`,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${encodeBase64(`${username}:${password}`)}`,
      },
    });
  }

  async getInstances(
    instanceFilter: string = "*"
  ): Promise<GetInstancesResponse> {
    const res = await this.fetch<GetInstancesResponse>("invoke/GetInstances", {
      method: "POST",
      body: new URLSearchParams({
        instanceFilter,
      }),
    });

    return res;
  }

  async createLicenseRequest(): Promise<CreateLicenseRequestResponse> {
    const res = await this.fetch<CreateLicenseRequestResponse>(
      "invoke/CreateLicenseRequest",
      {
        method: "POST",
      }
    );

    return res;
  }

  async createLicenseRequestAndWait() {
    let result,
      { statusCode } = await this.createLicenseRequest();

    while (statusCode === "running") {
      setTimeout(async () => {
        const res = await this.createLicenseRequest();

        statusCode = res.statusCode;
        result = res;
      }, 1000);
    }

    return result;
  }

  async getInstanceStatistics(
    instanceID: string
  ): Promise<GetInstanceStatisticsResponse> {
    const res = await this.fetch<GetInstanceStatisticsResponse>(
      "invoke/GetInstanceStatistics",
      {
        method: "POST",
        body: new URLSearchParams({
          instanceID,
        }),
      }
    );

    return res;
  }

  async getFolderStatistics(
    instanceID: string
  ): Promise<GetFolderStatisticsResponse> {
    const res = await this.fetch<GetFolderStatisticsResponse>(
      "invoke/GetFolderStatistics",
      {
        method: "POST",
        body: new URLSearchParams({
          instanceID,
        }),
      }
    );

    return res;
  }

  async getChildFolders(instanceID: string): Promise<GetChildFoldersResponse> {
    const res = await this.fetch<GetChildFoldersResponse>(
      "invoke/GetChildFolders",
      {
        method: "POST",
        body: new URLSearchParams({
          instanceID,
        }),
      }
    );

    return res;
  }
}
