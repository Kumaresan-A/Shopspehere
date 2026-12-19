import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

import { shouldRestoreProductsScroll } from '@/features/products/utils/productQueryParams';

const SCROLL_STORAGE_PREFIX = 'shopsphere:products:scroll:';
const MAX_RESTORE_FRAMES = 20;
const SCROLL_TOLERANCE_PX = 2;

const getScrollStorageKey = (scrollKey: string): string =>
  `${SCROLL_STORAGE_PREFIX}${scrollKey}`;

export const readProductScrollY = (scrollKey: string): number | null => {
  try {
    const raw = window.sessionStorage.getItem(getScrollStorageKey(scrollKey));
    if (raw === null) return null;
    const parsed = Number(raw);
    return Number.isFinite(parsed) && parsed >= 0 ? parsed : null;
  } catch {
    return null;
  }
};

export const saveProductScrollY = (scrollKey: string, y: number): void => {
  try {
    window.sessionStorage.setItem(
      getScrollStorageKey(scrollKey),
      String(Math.max(0, Math.round(y)))
    );
  } catch {
    // Ignore storage errors (e.g. private mode / restricted storage)
  }
};

const getCurrentUrlKey = (): string =>
  `${window.location.pathname}${window.location.search}`;

export const useProductScrollRestoration = (
  scrollKey: string,
  enabled: boolean,
  isReady: boolean
) => {
  const location = useLocation();
  const navigationType = useNavigationType();

  const restoredLocationKeyRef = useRef<string | null>(null);
  const isRestoringRef = useRef<boolean>(false);
  const latestScrollYRef = useRef<number>(0);
  const hasScrolledRef = useRef<boolean>(false);

  const shouldRestore =
    enabled &&
    (navigationType === 'POP' || shouldRestoreProductsScroll(location.state));

  useEffect(() => {
    if (!enabled) return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, [enabled]);

  useLayoutEffect(() => {
    if (!shouldRestore || !isReady) return;
    if (restoredLocationKeyRef.current === location.key) return;

    const savedY = readProductScrollY(scrollKey);
    if (savedY === null) {
      restoredLocationKeyRef.current = location.key;
      return;
    }

    isRestoringRef.current = true;
    let frameId: number | null = null;
    let attempts = 0;
    let stableFrames = 0;
    let cancelledByUser = false;

    const cancelOnUserInput = () => {
      cancelledByUser = true;
      isRestoringRef.current = false;
      restoredLocationKeyRef.current = location.key;
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
        frameId = null;
      }
      detachUserListeners();
    };

    const detachUserListeners = () => {
      window.removeEventListener('wheel', cancelOnUserInput);
      window.removeEventListener('touchstart', cancelOnUserInput);
      window.removeEventListener('pointerdown', cancelOnUserInput);
      window.removeEventListener('keydown', cancelOnUserInput);
    };

    window.addEventListener('wheel', cancelOnUserInput, { passive: true });
    window.addEventListener('touchstart', cancelOnUserInput, { passive: true });
    window.addEventListener('pointerdown', cancelOnUserInput, { passive: true });
    window.addEventListener('keydown', cancelOnUserInput);

    const attemptRestore = () => {
      if (cancelledByUser || getCurrentUrlKey() !== scrollKey) {
        isRestoringRef.current = false;
        detachUserListeners();
        return;
      }

      const maxScrollable = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetY = Math.min(savedY, maxScrollable);

      window.scrollTo({ top: targetY, behavior: 'auto' });
      attempts += 1;

      const reachedTarget =
        maxScrollable >= savedY - SCROLL_TOLERANCE_PX &&
        Math.abs(window.scrollY - savedY) <= SCROLL_TOLERANCE_PX;

      if (reachedTarget) {
        stableFrames += 1;
      } else {
        stableFrames = 0;
      }

      if (stableFrames >= 2 || attempts >= MAX_RESTORE_FRAMES) {
        latestScrollYRef.current = window.scrollY;
        isRestoringRef.current = false;
        restoredLocationKeyRef.current = location.key;
        detachUserListeners();
        return;
      }

      frameId = window.requestAnimationFrame(attemptRestore);
    };

    attemptRestore();

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      isRestoringRef.current = false;
      detachUserListeners();
    };
  }, [shouldRestore, isReady, scrollKey, location.key]);

  useLayoutEffect(() => {
    if (!enabled) return;

    hasScrolledRef.current = false;
    let rafId: number | null = null;

    const handleScroll = () => {
      if (isRestoringRef.current || getCurrentUrlKey() !== scrollKey) {
        return;
      }

      latestScrollYRef.current = window.scrollY;
      hasScrolledRef.current = true;

      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        if (!isRestoringRef.current && getCurrentUrlKey() === scrollKey) {
          saveProductScrollY(scrollKey, latestScrollYRef.current);
        }
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      if (hasScrolledRef.current && !isRestoringRef.current) {
        saveProductScrollY(scrollKey, latestScrollYRef.current);
      }
    };
  }, [enabled, scrollKey]);
};
