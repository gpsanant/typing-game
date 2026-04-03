export interface InputHandlerOptions {
  onChar: (char: string) => void;
  onBackspace: () => void;
  onRestart: () => void;
}

export function createInputHandler(
  container: HTMLElement,
  options: InputHandlerOptions,
): () => void {
  let tabPressed = false;

  function handleKeyDown(e: KeyboardEvent) {
    // Block paste
    if ((e.ctrlKey || e.metaKey) && e.key === 'v') {
      e.preventDefault();
      return;
    }

    // Block other modifier combos except shift
    if (e.ctrlKey || e.metaKey || e.altKey) {
      return;
    }

    // Track Tab for restart shortcut
    if (e.key === 'Tab') {
      e.preventDefault();
      tabPressed = true;
      return;
    }

    if (e.key === 'Enter' && tabPressed) {
      e.preventDefault();
      tabPressed = false;
      options.onRestart();
      return;
    }

    // Reset tab tracking on any other key
    if (e.key !== 'Enter') {
      tabPressed = false;
    }

    if (e.key === 'Backspace') {
      e.preventDefault();
      options.onBackspace();
      return;
    }

    // Only process single printable characters
    if (e.key.length === 1) {
      e.preventDefault();
      options.onChar(e.key);
    }
  }

  container.addEventListener('keydown', handleKeyDown);

  return () => {
    container.removeEventListener('keydown', handleKeyDown);
  };
}

export function setupFocusManagement(
  container: HTMLElement,
  overlay: HTMLElement,
): () => void {
  function updateOverlay() {
    const isFocused = container === document.activeElement || container.contains(document.activeElement);
    overlay.style.display = isFocused ? 'none' : 'flex';
  }

  function handleFocus() {
    updateOverlay();
  }

  function handleBlur() {
    // Delay to allow focus to settle
    setTimeout(updateOverlay, 100);
  }

  function handleOverlayClick() {
    container.focus();
  }

  container.addEventListener('focus', handleFocus);
  container.addEventListener('blur', handleBlur);
  overlay.addEventListener('click', handleOverlayClick);

  // Initial state
  updateOverlay();

  return () => {
    container.removeEventListener('focus', handleFocus);
    container.removeEventListener('blur', handleBlur);
    overlay.removeEventListener('click', handleOverlayClick);
  };
}
