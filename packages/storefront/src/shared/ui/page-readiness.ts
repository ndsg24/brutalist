// The route has committed and its controls are hydrated when this runs. The
// opening photograph can hold the loader briefly, even if the request stalls.
const coverWaitLimit = 2000;

export function waitForPage(signal: AbortSignal): Promise<void> {
  const cover = document.querySelector<HTMLImageElement>('main img[data-route-cover]');
  const box = cover?.getBoundingClientRect();

  if (
    !cover ||
    !box?.width ||
    !box.height ||
    box.bottom <= 0 ||
    box.top >= innerHeight ||
    signal.aborted
  ) {
    return Promise.resolve();
  }

  const image = cover;

  return new Promise<void>((resolve) => {
    const timeout = window.setTimeout(done, coverWaitLimit);

    function done() {
      window.clearTimeout(timeout);
      image.removeEventListener('load', decode);
      image.removeEventListener('error', done);
      signal.removeEventListener('abort', done);
      resolve();
    }

    function decode() {
      void image.decode().then(done, () => {
        // Switching a picture source on resize can cancel a decode before
        // the replacement loads. Its load or error event will settle this wait.
        if (image.complete) {
          done();
        }
      });
    }

    image.addEventListener('load', decode);
    image.addEventListener('error', done, { once: true });
    signal.addEventListener('abort', done, { once: true });

    if (image.complete && image.currentSrc) {
      decode();
    }
  });
}
