/* eslint-disable no-console */
type LogLevel = 'info' | 'warn' | 'error';

const formatMessage = (level: LogLevel, message: string, meta?: unknown) => {
  const time = new Date().toISOString();
  return `[${time}] [${level.toUpperCase()}] ${message} ${
    meta ? JSON.stringify(meta) : ''
  }`;
};

export const logger = {
  info: (message: string, meta?: unknown) => console.log(formatMessage('info', message, meta)),
  warn: (message: string, meta?: unknown) => console.warn(formatMessage('warn', message, meta)),
  error: (message: string, meta?: unknown) =>
    console.error(formatMessage('error', message, meta)),
};


