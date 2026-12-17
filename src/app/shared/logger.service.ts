import { Injectable } from "@angular/core";
import { DEBUG_LOG } from "./env.dev";

@Injectable({ providedIn: 'root' })
export class Logger {
    readonly debug = (source: string, message: string, ...data: unknown[]) => {
        if (DEBUG_LOG) console.debug(`[${source}] ${message}`, ...data);
    };

    readonly info = (source: string, message: string, ...data: unknown[]) => {
        if (DEBUG_LOG) console.info(`[${source}] ${message}`, ...data);
    };

    readonly warn = (source: string, message: string, ...data: unknown[]) => {
        if (DEBUG_LOG) console.warn(`[${source}] ${message}`, ...data);
    };

    readonly error = (source: string, message: string, ...data: unknown[]) => {
        if (DEBUG_LOG) console.error(`[${source}] ${message}`, ...data);
    };
}