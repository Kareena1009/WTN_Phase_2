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

function getChangedProps(prevProps, nextProps) {
  const keys = new Set([...Object.keys(prevProps || {}), ...Object.keys(nextProps || {})]);
  const changes = {};

  keys.forEach((key) => {
    if (key === 'onLog') return;
    if (!Object.is(prevProps[key], nextProps[key])) {
      changes[key] = {
        from: prevProps[key],
        to: nextProps[key],
      };
    }
  });

  return changes;
}

/**
 * Higher Order Component that logs mount, unmount, render count,
 * and prop changes with timestamps while forwarding all props
 * and preserving React DevTools displayName.
 */
function withLogger(WrappedComponent) {
  const componentName =
    WrappedComponent.displayName || WrappedComponent.name || 'Component';

  function WithLogger({ onLog, ...restProps }) {
    const renderCountRef = useRef(0);
    const prevPropsRef = useRef(restProps);
    const isMountedRef = useRef(false);

    renderCountRef.current += 1;
    const currentRender = renderCountRef.current;

    const emitLog = (type, message, details = null) => {
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: getTimestamp(),
        component: componentName,
        type,
        renderCount: currentRender,
        message,
        details,
      };

      const styleMap = {
        MOUNT: 'color: #16a34a; font-weight: bold;',
        UNMOUNT: 'color: #dc2626; font-weight: bold;',
        RENDER: 'color: #2563eb; font-weight: bold;',
        PROPS_CHANGE: 'color: #d97706; font-weight: bold;',
      };

      console.log(
        `%c[${entry.timestamp}] [${componentName}] ${type}%c ${message}`,
        styleMap[type] || '',
        'color: inherit;',
        details ?? ''
      );

      if (typeof onLog === 'function') {
        onLog(entry);
      }
    };

    // Track mount and unmount lifecycle
    useEffect(() => {
      emitLog('MOUNT', `${componentName} mounted (render #${renderCountRef.current})`);

      return () => {
        emitLog('UNMOUNT', `${componentName} unmounted after ${renderCountRef.current} render(s)`);
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Track renders and prop changes after mount
    useEffect(() => {
      if (!isMountedRef.current) {
        isMountedRef.current = true;
        prevPropsRef.current = restProps;
        return;
      }

      emitLog('RENDER', `${componentName} re-rendered (count: ${currentRender})`);

      const changes = getChangedProps(prevPropsRef.current, restProps);
      if (Object.keys(changes).length > 0) {
        emitLog('PROPS_CHANGE', `Changed props: ${Object.keys(changes).join(', ')}`, changes);
      }

      prevPropsRef.current = restProps;
    });

    return <WrappedComponent {...restProps} />;
  }

  WithLogger.displayName = `withLogger(${componentName})`;
  return WithLogger;
}

export default withLogger;
