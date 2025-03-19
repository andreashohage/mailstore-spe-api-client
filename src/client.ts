import { type $Fetch, ofetch } from "ofetch";
import { encodeBase64 } from "@std/encoding/base64";
import type {
  CreateLicenseRequestResponse,
  FindInstancesResponse,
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

  async findInstances(instanceFilter: string): Promise<FindInstancesResponse> {
    const res = await this.fetch<FindInstancesResponse>("invoke/GetInstances", {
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
}
