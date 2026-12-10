type ThrottledFunction = (() => void) & {cancel: () => void};

export function throttle(callback: () => void, limit = 300): ThrottledFunction {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let trailingCall = false;

  const throttled: ThrottledFunction = () => {
    if (timer !== undefined) {
      trailingCall = true;
      return;
    }

    timer = setTimeout(() => {
      timer = undefined;

      if (trailingCall) {
        trailingCall = false;
        callback();
      }
    }, limit);

    callback();
  };

  throttled.cancel = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      timer = undefined;
    }

    trailingCall = false;
  };

  return throttled;
}
