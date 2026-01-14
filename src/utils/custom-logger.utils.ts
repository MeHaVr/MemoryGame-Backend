import { LoggerService } from '@nestjs/common';
import * as moment from 'moment-timezone';
import {
  createLogger,
  Logger as WinstonLogger,
  format,
  transports,
} from 'winston';

export class CustomLogger implements LoggerService {
  private readonly CH_TIME_FORMAT = moment()
    .tz('Europe/Zurich')
    .format('YYYY-MM-DD HH:mm:ss');
  private readonly winstonLogger: WinstonLogger;

  constructor() {
    this.winstonLogger = createLogger({
      transports: [
        new transports.Console({
          level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
          format: format.combine(
            format.cli(),
            format.splat(),
            format.timestamp({
              format: this.CH_TIME_FORMAT,
            }),
            format.printf((info) => {
              return `[${info.context}] ${info.timestamp} ${info.level}: ${info.message}`;
            }),
          ),
        }),
      ],
    });
  }

  log(message: any, ...optionalParams: any[]): void {
    this.winstonLogger.info(message, { context: optionalParams[0] });
  }

  error(message: any, trace?: string, context?: string): void {
    this.winstonLogger.error(message, { trace, context });
  }

  warn(message: any, ...optionalParams: any[]): void {
    this.winstonLogger.warn(message, { context: optionalParams[0] });
  }

  debug?(message: any, ...optionalParams: any[]): void {
    if (
      (process.env.DEBUG_MODULES_WHITE_LIST &&
        !process.env.DEBUG_MODULES_WHITE_LIST.includes(optionalParams[0])) ||
      (process.env.DEBUG_MODULES_BLACK_LIST &&
        process.env.DEBUG_MODULES_BLACK_LIST.includes(optionalParams[0]))
    ) {
      return;
    }
    this.winstonLogger.debug(message, { context: optionalParams[0] });
  }

  verbose?(message: any, ...optionalParams: any[]): void {
    this.winstonLogger.verbose(message, optionalParams);
  }
}
