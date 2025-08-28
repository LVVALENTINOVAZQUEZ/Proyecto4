import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const date = new Date().toLocaleString('es-AR', {
      hour12: false, // 👈 fuerza el formato de 24 horas
    });
    console.log(
      `${date} -- Logger Middleware global ${req.method} en la ruta ${req.url}`,
    );
    next();
  }
}








// import { Injectable, NestMiddleware } from "@nestjs/common";
// import { NextFunction } from "express";


// @Injectable()
// export class LoggerMiddleware implements NestMiddleware {
//     use(req: any, res: any, next: (error?: any) => void) {
//       const timestamp = new Date().toISOString();
//         const method = req.method;
//         const route = (req.originalUrl || req.url);
//         console.log(`[${timestamp}] ${method} ${route}`);
//         next();
//     }
// }

// export function loggerGlobal(req: Request, res: Response, next: NextFunction){
//     console.log(
//         `Estás ejecutando un método ${req.method} en la ruta ${req.url}`,
//     );
//     next();
// }


// src/middlewares/logger.middleware.ts


// import { Injectable, NestMiddleware } from '@nestjs/common';
// import { Request, Response, NextFunction } from 'express';

// @Injectable()
// export class LoggerMiddleware implements NestMiddleware {
//   use(req: Request, res: Response, next: NextFunction): void {
   
//     const timestamp = new Date().toISOString();
//     const method = req.method;
//     const route = req.originalUrl || req.url;
//     console.log(`[${timestamp}] ${method} ${route}`);
//     next();
//   }
// }


// export function loggerGlobal(req: Request, res: Response, next: NextFunction): void {
//   const timestamp = new Date().toLocaleString('es-AR', {
//     timeZone: 'America/Argentina/Buenos_Aires',
//     day: 'numeric',
//     month: 'numeric',
//     year: 'numeric',
//     hour: '2-digit',
//     minute: '2-digit',
//     second: '2-digit',
//     hour12: false,
//   });

//   const route = req.originalUrl || req.url;
//   console.log(`[${timestamp}] ${req.method} ${route}`);
//   next();
// }
