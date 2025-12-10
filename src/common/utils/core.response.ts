import { PaginatedResponse } from './paginate-response';

export type PaginatedMeta = PaginatedResponse<unknown>['meta'];

export class CoreResponse {
  static created<T>(message: string, data: T) {
    return {
      status: 'created',
      message,
      data,
    };
  }

  static updated<T>(message: string, data: T) {
    return {
      status: 'updated',
      message,
      data,
    };
  }

  static deleted(message: string) {
    return {
      status: 'deleted',
      message,
    };
  }
}
