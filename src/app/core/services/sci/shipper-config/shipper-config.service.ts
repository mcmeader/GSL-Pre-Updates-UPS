import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { ShipperConfig } from "@models/sci/shipper-config.model";
import { CommonUtils } from "@utils/common/common.utils";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class ShipperConfigService {
  private http = inject(HttpClient);
  private commonUtils = inject(CommonUtils);
  private errorHandler = inject(ErrorhandleService);

  baseUrl = environment.apiUrl.concat("");

  constructor() {}

  getShipperConfig(searchTxt: string, loginId: string | undefined) {
    return this.http
      .get<
        ShipperConfig[]
      >(`${this.baseUrl}search/${loginId}${searchTxt ? "?searchText=" + searchTxt : ""}`)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<any>(
            error,
            error.status,
            "Shipper Config Service: Get Shipper Config",
            BANNER_TYPE.SHIPPER_CONFIG_ERROR,
          ),
        ),
      );
  }

  deleteShipperConfig(shipperId: string) {
    return this.http.delete(`${this.baseUrl}${shipperId}`).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<any>(
          error,
          error.status,
          "Shipper Config Service: Delete Shipper Config",
          BANNER_TYPE.SHIPPER_CONFIG_ERROR,
        ),
      ),
    );
  }

  addShipperConfig(loginId: string, payload: any) {
    return this.http
      .post(`${this.baseUrl}saveshipperinfo/${loginId}`, payload)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<any>(
            error,
            error.status,
            "Shipper Config Service: Post Shipper Config",
            BANNER_TYPE.SHIPPER_CONFIG_ERROR,
          ),
        ),
      );
  }
}
