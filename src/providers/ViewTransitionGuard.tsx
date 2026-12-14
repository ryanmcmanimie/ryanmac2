"use client";

import { useEffect } from "react";

/**
 * Chromium aborts a view transition if the DOM-update callback hasn't settled in
 * ~4s. next-view-transitions keeps that callback pending until React commits the
 * new route, so any navigation slower than the budget aborts — and because the
 * library calls `transition.ready.then(onTransitionReady)` with no catch handler,
 * the abort surfaces as an unhandled "TimeoutError: Transition was aborted because
 * of timeout in DOM update".
 *
 * Hand back a transition whose `ready` stays pending on abort. That skips
 * onTransitionReady (its animations would target pseudo-elements that no longer
 * exist) and leaves nothing to reject. The navigation itself already completed by
 * then, so only the animation is dropped.
 */
export function ViewTransitionGuard() {
  useEffect(() => {
    if (!("startViewTransition" in document) || window.__viewTransitionGuard) {
      return;
    }
    window.__viewTransitionGuard = true;

    const native = document.startViewTransition.bind(document);

    document.startViewTransition = (callbackOptions) => {
      const transition = native(callbackOptions);

      const neverSettles = new Promise<never>(() => {});
      const ready = transition.ready.catch(() => neverSettles);
      transition.finished.catch(() => {});
      transition.updateCallbackDone.catch(() => {});

      return new Proxy(transition, {
        get(target, prop) {
          if (prop === "ready") return ready;
          const value = Reflect.get(target, prop);
          return typeof value === "function" ? value.bind(target) : value;
        },
      });
    };
  }, []);

  return null;
}

declare global {
  interface Window {
    __viewTransitionGuard?: boolean;
  }
}
