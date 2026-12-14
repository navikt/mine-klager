import { POST as logHandler } from '@navikt/next-logger/app-dir';
import { getToken, validateToken } from '@navikt/oasis';
import { levels } from 'pino';
import { isLocal } from '@/lib/environment';
import { getLogger } from '@/lib/logger';

const logger = getLogger('frontend-logger');

// The body is rebuilt before it reaches `@navikt/next-logger`, which spreads `bindings` and object messages into the log line.
export async function POST(request: Request): Promise<Response> {
  if (!(isLocal || (await isAuthenticated(request.headers)))) {
    return Response.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const logEvent = parseLogEvent(await request.text());

  if (logEvent === null) {
    // Logged without the payload, so a changed format in `@navikt/next-logger` is visible without logging user input.
    logger.warn('Rejected invalid frontend log event');

    return Response.json({ error: 'Invalid log event' }, { status: 400 });
  }

  return logHandler(
    new Request(request.url, {
      method: 'POST',
      headers: getForwardedHeaders(request.headers),
      body: JSON.stringify(logEvent),
    }),
  );
}

interface ErrorMessage {
  type?: string;
  stack?: string;
  message?: string;
}

type Message = string | { err: ErrorMessage };

interface LogEvent {
  level: { label: string };
  ts: number;
  messages: Message[];
}

const isAuthenticated = async (headers: Headers): Promise<boolean> => {
  const token = getToken(headers);

  if (token === null) {
    return false;
  }

  const validation = await validateToken(token);

  return validation.ok;
};

const parseLogEvent = (text: string): LogEvent | null => {
  const body = parseJson(text);

  if (!(isRecord(body) && isRecord(body.level)) || typeof body.ts !== 'number' || !Array.isArray(body.messages)) {
    return null;
  }

  const { label } = body.level;

  if (typeof label !== 'string' || !Object.hasOwn(levels.values, label)) {
    return null;
  }

  return { level: { label }, ts: body.ts, messages: body.messages.map(toMessage) };
};

// Objects other than errors are stringified, so they cannot add or override fields in the log line.
const toMessage = (message: unknown): Message => {
  if (typeof message === 'string') {
    return message;
  }

  if (isRecord(message) && isRecord(message.err)) {
    const { type, stack, message: errorMessage } = message.err;

    return {
      err: { type: toOptionalString(type), stack: toOptionalString(stack), message: toOptionalString(errorMessage) },
    };
  }

  return JSON.stringify(message);
};

const FORWARDED_HEADERS = ['user-agent', 'x-request-id'];

const getForwardedHeaders = (headers: Headers): Headers => {
  const forwarded = new Headers();

  for (const name of FORWARDED_HEADERS) {
    const value = headers.get(name);

    if (value !== null) {
      forwarded.set(name, value);
    }
  }

  return forwarded;
};

const parseJson = (text: string): unknown => {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const toOptionalString = (value: unknown): string | undefined => (typeof value === 'string' ? value : undefined);
