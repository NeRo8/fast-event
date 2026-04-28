import { logout } from "@/src/utils/logout";
import { isAxiosError } from "axios";

export interface IErrorHandler {
  handle(error: Error | unknown): void;
}

// Error handling implementation (Single Responsibility Principle)
export class ErrorHandler implements IErrorHandler {
  private showErrorMessage(error: Error): void {
    //TODO: implement error handling
    console.error(error);
  }

  handle(error: Error | unknown): void {
    // Ensure we have an Error object
    const errorObj = error instanceof Error ? error : new Error(String(error));

    // Handle 401 Unauthorized only for the main API entity
    if (isAxiosError(errorObj) && errorObj.response?.status === 401) {
      //TODO: implement logout
      logout();
      return;
    }

    this.showErrorMessage(errorObj);
  }
}

export const errorHandler = new ErrorHandler();
