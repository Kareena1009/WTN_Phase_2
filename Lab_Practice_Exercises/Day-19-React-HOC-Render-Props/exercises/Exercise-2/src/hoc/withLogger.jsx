import React, { useEffect, useRef } from 'react';

function getTimestamp() {
  return new Date().toLocaleTimeString('en-IN', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    fractionalSecondDigits: 3,
  });
}

function findPropChanges(prevProps, nextProps) {
  const keys = new Set([...Object.keys(prevProps || {}), ...Object.keys(nextProps || {})]);
  const changed = {};

  keys.forEach((key) => {
    if (key === 'onLog') return;
    if (!Object.is(prevProps[key], nextProps[key])) {
      changed[key] = {
        from: Array.isArray(prevProps[key]) ? `Array(${prevProps[key].length})` : prevProps[key],
        to: Array.isArray(nextProps[key]) ? `Array(${nextProps[key].length})` : nextProps[key],
      };
    }
  });

  return changed;
}

export default function withLogger(WrappedComponent) {
  const componentName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLogger({ onLog, ...restProps }) {
    const renderCountRef = useRef(0);
    const prevPropsRef = useRef(restProps);
    const mountedRef = useRef(false);

    renderCountRef.current += 1;
    const renderCount = renderCountRef.current;

    const logEvent = (type, message, details = null) => {
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: getTimestamp(),
        component: componentName,
        type,
        message,
        details,
      };

      console.log(
        `[${entry.timestamp}] [${componentName}] ${type}: ${message}`,
        details ?? ''
      );

      if (typeof onLog === 'function') {
        onLog(entry);
      }
    };

    useEffect(() => {
      logEvent('MOUNT', `Mounted (render #${renderCountRef.current})`);
      return () => {
        logEvent('UNMOUNT', `Unmounted after ${renderCountRef.current} render(s)`);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
      if (!mountedRef.current) {
        mountedRef.current = true;
        prevPropsRef.current = restProps;
        return;
      }

      logEvent('RENDER', `Re-rendered (render #${renderCount})`);
      const changes = findPropChanges(prevPropsRef.current, restProps);
      if (Object.keys(changes).length > 0) {
        logEvent('PROPS_CHANGE', `Changed: ${Object.keys(changes).join(', ')}`, changes);
      }
      prevPropsRef.current = restProps;
    });

    return <WrappedComponent {...restProps} />;
  }

  WithLogger.displayName = `withLogger(${componentName})`;
  return WithLogger;
}
