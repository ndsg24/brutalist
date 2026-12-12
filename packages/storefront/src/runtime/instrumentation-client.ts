// Next calls this for Link, programmatic navigation and history traversal.
export function onRouterTransitionStart(url: string) {
  window.dispatchEvent(new CustomEvent('storefront:navigate', { detail: url }));
}
