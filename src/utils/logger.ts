/**
 * Centralized Logging Utility
 *
 * Provides structured logging throughout the application with:
 * - Multiple log levels (debug, info, warn, error)
 * - Timestamps and context
 * - Environment-based filtering
 * - User context tracking
 */

export enum LogLevel {
  DEBUG = 'DEBUG',
  INFO = 'INFO',
  WARN = 'WARN',
  ERROR = 'ERROR',
}

export interface LogContext {
  component?: string;
  action?: string;
  userId?: string;
  userRole?: string;
  metadata?: Record<string, unknown>;
}

export interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: LogContext;
  error?: Error;
}

class Logger {
  private isDevelopment: boolean;
  private isProduction: boolean;

  constructor() {
    this.isDevelopment = process.env.NODE_ENV === 'development';
    this.isProduction = process.env.NODE_ENV === 'production';
  }

  /**
   * Format log entry with timestamp and context
   */
  private formatLogEntry(
    level: LogLevel,
    message: string,
    context?: LogContext,
    error?: Error
  ): LogEntry {
    return {
      timestamp: new Date().toISOString(),
      level,
      message,
      context,
      error,
    };
  }

  /**
   * Output log to console with appropriate styling
   */
  private output(entry: LogEntry): void {
    const { timestamp, level, message, context, error } = entry;
    const time = new Date(timestamp).toLocaleTimeString();

    // Color codes for different log levels
    const colors = {
      [LogLevel.DEBUG]: '\x1b[36m', // Cyan
      [LogLevel.INFO]: '\x1b[32m',  // Green
      [LogLevel.WARN]: '\x1b[33m',  // Yellow
      [LogLevel.ERROR]: '\x1b[31m', // Red
    };
    const reset = '\x1b[0m';
    const color = colors[level];

    // Build log message
    let logMessage = `${color}[${level}]${reset} ${time} - ${message}`;

    if (context) {
      if (context.component) {
        logMessage += ` | Component: ${context.component}`;
      }
      if (context.action) {
        logMessage += ` | Action: ${context.action}`;
      }
      if (context.userId) {
        logMessage += ` | User: ${context.userId}`;
      }
      if (context.userRole) {
        logMessage += ` | Role: ${context.userRole}`;
      }
    }

    // Output to console
    switch (level) {
      case LogLevel.DEBUG:
        console.debug(logMessage, context?.metadata || '');
        break;
      case LogLevel.INFO:
        console.info(logMessage, context?.metadata || '');
        break;
      case LogLevel.WARN:
        console.warn(logMessage, context?.metadata || '');
        break;
      case LogLevel.ERROR:
        console.error(logMessage, context?.metadata || '', error || '');
        break;
    }
  }

  /**
   * Send log to remote logging service (production only)
   */
  private async sendToRemote(entry: LogEntry): Promise<void> {
    if (!this.isProduction) return;

    try {
      // TODO: Implement remote logging service integration
      // Example: Send to CloudWatch, DataDog, Sentry, etc.
      // await fetch('/api/logs', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(entry),
      // });
    } catch (error) {
      // Fail silently to avoid infinite logging loops
      console.error('Failed to send log to remote service:', error);
    }
  }

  /**
   * Log debug message (development only)
   */
  debug(message: string, context?: LogContext): void {
    if (!this.isDevelopment) return;

    const entry = this.formatLogEntry(LogLevel.DEBUG, message, context);
    this.output(entry);
  }

  /**
   * Log info message
   */
  info(message: string, context?: LogContext): void {
    const entry = this.formatLogEntry(LogLevel.INFO, message, context);
    this.output(entry);
  }

  /**
   * Log warning message
   */
  warn(message: string, context?: LogContext): void {
    const entry = this.formatLogEntry(LogLevel.WARN, message, context);
    this.output(entry);

    // Send warnings to remote in production
    if (this.isProduction) {
      this.sendToRemote(entry);
    }
  }

  /**
   * Alias for warn() for backwards compatibility
   */
  warning(message: string, context?: LogContext): void {
    this.warn(message, context);
  }

  /**
   * Log error message
   */
  error(message: string, error?: Error, context?: LogContext): void {
    const entry = this.formatLogEntry(LogLevel.ERROR, message, context, error);
    this.output(entry);

    // Always send errors to remote in production
    if (this.isProduction) {
      this.sendToRemote(entry);
    }
  }

  /**
   * Log user action
   */
  userAction(action: string, context?: Omit<LogContext, 'action'>): void {
    this.info(`User action: ${action}`, { ...context, action });
  }

  /**
   * Log navigation event
   */
  navigation(from: string, to: string, context?: LogContext): void {
    this.debug(`Navigation: ${from} -> ${to}`, {
      ...context,
      action: 'navigation',
      metadata: { from, to },
    });
  }

  /**
   * Log API call
   */
  apiCall(method: string, endpoint: string, context?: LogContext): void {
    this.debug(`API Call: ${method} ${endpoint}`, {
      ...context,
      action: 'api_call',
      metadata: { method, endpoint },
    });
  }

  /**
   * Log API response
   */
  apiResponse(
    method: string,
    endpoint: string,
    status: number,
    context?: LogContext
  ): void {
    const level = status >= 400 ? LogLevel.WARN : LogLevel.DEBUG;
    const message = `API Response: ${method} ${endpoint} - ${status}`;

    if (level === LogLevel.WARN) {
      this.warn(message, {
        ...context,
        action: 'api_response',
        metadata: { method, endpoint, status },
      });
    } else {
      this.debug(message, {
        ...context,
        action: 'api_response',
        metadata: { method, endpoint, status },
      });
    }
  }

  /**
   * Log form submission
   */
  formSubmit(formName: string, context?: LogContext): void {
    this.info(`Form submitted: ${formName}`, {
      ...context,
      action: 'form_submit',
      metadata: { formName },
    });
  }

  /**
   * Log authentication event
   */
  auth(event: 'login' | 'logout' | 'register' | 'session_check', context?: LogContext): void {
    this.info(`Auth event: ${event}`, {
      ...context,
      action: 'auth',
      metadata: { event },
    });
  }

  /**
   * Log data modification
   */
  dataChange(
    operation: 'create' | 'update' | 'delete',
    entity: string,
    entityId?: string,
    context?: LogContext
  ): void {
    this.info(`Data ${operation}: ${entity}${entityId ? ` (${entityId})` : ''}`, {
      ...context,
      action: 'data_change',
      metadata: { operation, entity, entityId },
    });
  }
}

// Export singleton instance
export const logger = new Logger();

// Export helper function to create context
export const createLogContext = (
  component: string,
  additionalContext?: Partial<LogContext>
): LogContext => ({
  component,
  ...additionalContext,
});
