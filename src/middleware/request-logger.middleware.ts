import { HttpStatus, Logger } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';

const logger = new Logger('HTTP');

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now();

  res.on('finish', () => {
    const time = Date.now() - start;
    const message = `${req.method} ${req.originalUrl} ${res.statusCode} ${time}ms`;

    if (res.statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      logger.error(message);
    } else if (res.statusCode >= HttpStatus.BAD_REQUEST) {
      logger.warn(message);
    } else {
      logger.log(message);
    }
  });

  next();
}
