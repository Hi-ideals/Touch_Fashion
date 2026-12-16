// Tiny toast channel: anything can call showToast, <Toaster /> displays it.
let listener = null;
let nextId = 0;

export function showToast(message) {
  listener?.({ id: ++nextId, message });
}

export function subscribeToast(fn) {
  listener = fn;
  return () => {
    if (listener === fn) listener = null;
  };
}
