import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type { ApiResponse } from "@common-models/api.common.model";
import type { GetAllMessages, HomeMessage } from "@models/home/message.model";
import type { Observable } from "rxjs";
import { catchError, filter, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { CommonUtils } from "../../utils/common/common.utils";
import { ErrorhandleService } from "../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class HomeMessageService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");

  addNewMessage(newMessage: HomeMessage): Observable<ApiResponse> {
    return this.http
      .post<ApiResponse>(this.baseUrl.concat(""), {
        message: newMessage,
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ApiResponse>(
            error,
            error.status,
            "Home Message Service: New Message",
          ),
        ),

        filter((value) => !!value),
      );
  }

  deleteMessage(messageId: number): Observable<ApiResponse> {
    return this.http
      .delete<ApiResponse>(this.baseUrl.concat(""), {
        params: { id: messageId },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ApiResponse>(
            error,
            error.status,
            "Home Message Service: Delete Message",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        filter((value) => !!value),
      );
  }

  editMessage(editedMessage: HomeMessage): Observable<ApiResponse> {
    return this.http
      .put<ApiResponse>(this.baseUrl.concat(""), {
        message: editedMessage,
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ApiResponse>(
            error,
            error.status,
            "Home Message Service: Edit Message",
          ),
        ),

        filter((value) => !!value),
      );
  }

  getCurrentMessages(): Observable<GetAllMessages> {
    return this.http.get<GetAllMessages>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetAllMessages>(
          error,
          error.status,
          "User Service: Get All Users",
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
    );
  }
}
