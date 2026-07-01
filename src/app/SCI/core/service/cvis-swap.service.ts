import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { ErrorhandleService } from "@services/error-handling/error-handle/errorhandle.service";
import type { Observable } from "rxjs";
import { catchError, filter, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import type {
  CvisSwap,
  DeleteCvisSwapResponse,
  GetAllCvisSwapsResponse,
} from "src/app/SCI/core/model/cvis-swap.model";
import type { EdiSwap } from "src/app/SCI/core/model/edi-swap.model";

@Injectable({
  providedIn: "root",
})
export class CvisSwapService {
  private readonly http = inject(HttpClient);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat(
    "/sci-cvis-swap-service/cvis-swap/",
  );

  deleteCvis(cvisId: number): Observable<DeleteCvisSwapResponse> {
    const url = `${this.baseUrl}?cvisSwapId=${cvisId}`;

    return this.http.delete<DeleteCvisSwapResponse>(url).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<DeleteCvisSwapResponse>(
          error,
          error.status,
          "CVIS Swap Service: Delete CVIS",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      filter((value) => !!value),
    );
  }

  addCvisSwap(data: EdiSwap) {
    return this.http.post(this.baseUrl.concat(""), data).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<void>(
          error,
          error.status,
          "Cvis Swap Service: Add Cvis Swap",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  editCvisSwap(data: CvisSwap) {
    return this.http.put(this.baseUrl.concat(""), data).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<void>(
          error,
          error.status,
          "Cvis Swap Service: Edit Cvis Swap",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getCvisSwap(): Observable<GetAllCvisSwapsResponse> {
    return this.http.get<GetAllCvisSwapsResponse>(this.baseUrl, {}).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetAllCvisSwapsResponse>(
          error,
          error.status,
          "SCI CVIS Swap service: Get All Cvis Swaps",
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
    );
  }
}
