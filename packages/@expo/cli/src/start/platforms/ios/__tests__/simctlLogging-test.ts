import * as Log from '../../../../log';
import type { SimControlLog } from '../simctlLogging';
import { onMessage } from '../simctlLogging';

jest.mock('../../../../log');

function createLog(image: string, messageType = 'Error'): SimControlLog {
  return {
    messageType,
    eventMessage: 'Something failed',
    subsystem: '',
    source: { image },
  } as unknown as SimControlLog;
}

describe(onMessage, () => {
  beforeEach(() => {
    jest.mocked(Log.error).mockClear();
    jest.mocked(Log.debug).mockClear();
  });

  it.each([
    'VideoToolbox',
    'MediaToolbox',
    'CoreMedia',
    'CoreGraphics',
    'TranslationUI',
    'VisionKitCore',
  ])('moves %s system errors to debug logs', (image) => {
    onMessage(createLog(image));
    expect(Log.error).not.toHaveBeenCalled();
    expect(Log.debug).toHaveBeenCalledTimes(1);
  });

  it('still prints errors from other images', () => {
    onMessage(createLog('MyApp'));
    expect(Log.error).toHaveBeenCalledTimes(1);
  });
});
