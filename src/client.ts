import { $Fetch, ofetch } from "ofetch";
import { CreateLicenseRequestResponse, FindInstancesResponse } from "./types";

// createLicenseRequest() {
//   return this.fetch("/invoke/CreateLicenseRequest", {
//     method: "POST",
//   });
// }

export class MailStoreAPIClient {
  private fetch: $Fetch;

  constructor(baseURL: string, username: string, password: string) {
    this.fetch = ofetch.create({
      baseURL: `${baseURL}/api`,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        Authorization: `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`,
      },
    });
  }

  async findInstances(instanceFilter: string) {
    const res = await this.fetch<FindInstancesResponse>("invoke/GetInstances", {
      method: "POST",
      body: new URLSearchParams({
        instanceFilter,
      }),
    });

    return res;
  }

  async createLicenseRequest() {
    const res = await this.fetch<CreateLicenseRequestResponse>(
      "invoke/CreateLicenseRequest",
      {
        method: "POST",
      }
    );

    return res;
  }
}
