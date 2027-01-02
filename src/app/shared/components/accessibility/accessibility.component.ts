
import { Component, HostListener, signal } from '@angular/core';

type TextAlign = 'left' | 'center' | 'right' | 'default';

@Component({
  selector: 'app-accessibility',
  standalone: true,
  templateUrl: './accessibility.component.html',
  styleUrl: './accessibility.component.scss',
})
export class Accessibility {
  readonly isOpen = signal(false);

  // Text settings
  readonly textSize = signal(100);
  readonly textSpacing = signal(false);
  readonly lineHeight = signal(false);
  readonly textAlign = signal<TextAlign>('default');
  readonly readableFont = signal(false);
  readonly dyslexiaFont = signal(false);

  // Visual settings
  readonly highContrast = signal(false);
  readonly darkMode = signal(false);
  readonly invertColors = signal(false);
  readonly lowSaturation = signal(false);
  readonly hideImages = signal(false);
  readonly largeCursor = signal(false);

  // Navigation settings
  readonly highlightLinks = signal(false);
  readonly highlightHeadings = signal(false);
  readonly highlightFocus = signal(false);

  // Reading assistance
  readonly reducedMotion = signal(false);
  readonly readingGuide = signal(false);
  readonly guideY = signal(180);
  readonly isSpeaking = signal(false);

  private readonly storageKey = 'sportsman-accessibility-settings';

  constructor() {
    this.loadSettings();
  }

  togglePanel() {
    this.isOpen.update(value => !value);
  }

  // TEXT SIZE
  increaseText() {
    this.textSize.update(value => Math.min(value + 10, 150));
    this.applySettings();
  }

  decreaseText() {
    this.textSize.update(value => Math.max(value - 10, 80));
    this.applySettings();
  }

  resetText() {
    this.textSize.set(100);
    this.applySettings();
  }

  // TEXT SPACING
  toggleTextSpacing() {
    this.textSpacing.update(value => !value);
    this.applySettings();
  }

  toggleLineHeight() {
    this.lineHeight.update(value => !value);
    this.applySettings();
  }

  setTextAlign(value: TextAlign) {
    this.textAlign.set(value);
    this.applySettings();
  }

  toggleFont() {
    this.readableFont.update(value => !value);
    if (this.readableFont()) this.dyslexiaFont.set(false);
    this.applySettings();
  }

  toggleDyslexiaFont() {
    this.dyslexiaFont.update(value => !value);
    if (this.dyslexiaFont()) this.readableFont.set(false);
    this.applySettings();
  }

  // VISUAL SETTINGS
toggleContrast() {
  this.highContrast.update(value => !value);

  if (this.highContrast()) {
    this.darkMode.set(false);
    this.invertColors.set(false);
  }

  this.applySettings();
}

toggleDarkMode() {
  this.darkMode.update(value => !value);

  if (this.darkMode()) {
    this.highContrast.set(false);
    this.invertColors.set(false);
  }

  this.applySettings();
}
 toggleInvertColors() {
  this.invertColors.update(value => !value);

  if (this.invertColors()) {
    this.highContrast.set(false);
    this.darkMode.set(false);
  }

  this.applySettings();
}
  toggleSaturation() {
    this.lowSaturation.update(value => !value);
    this.applySettings();
  }

  toggleImages() {
    this.hideImages.update(value => !value);
    this.applySettings();
  }

  toggleCursor() {
    this.largeCursor.update(value => !value);
    this.applySettings();
  }

  // NAVIGATION SETTINGS
  toggleLinks() {
    this.highlightLinks.update(value => !value);
    this.applySettings();
  }

  toggleHeadings() {
    this.highlightHeadings.update(value => !value);
    this.applySettings();
  }

  toggleFocus() {
    this.highlightFocus.update(value => !value);
    this.applySettings();
  }

  // MOTION AND READING
  toggleMotion() {
    this.reducedMotion.update(value => !value);
    this.applySettings();
  }

  toggleReadingGuide() {
    this.readingGuide.update(value => !value);
    this.applySettings();
  }

  @HostListener('window:pointermove', ['$event'])
  onPointerMove(event: PointerEvent) {
    if (this.readingGuide()) {
      this.guideY.set(event.clientY);
    }
  }

  readSelectedText() {
    const selectedText = window.getSelection()?.toString().trim();

    if (!selectedText) {
      return;
    }

    this.stopSpeaking();

    if (!('speechSynthesis' in window)) {
      return;
    }

    const speech = new SpeechSynthesisUtterance(selectedText);
    speech.rate = 0.95;
    speech.pitch = 1;

    speech.onstart = () => this.isSpeaking.set(true);
    speech.onend = () => this.isSpeaking.set(false);
    speech.onerror = () => this.isSpeaking.set(false);

    window.speechSynthesis.speak(speech);
  }

  stopSpeaking() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking.set(false);
  }

  skipToContent() {
    const target =
      document.querySelector<HTMLElement>('#main-content') ??
      document.querySelector<HTMLElement>('main') ??
      document.querySelector<HTMLElement>('app-home');

    if (target) {
      target.setAttribute('tabindex', '-1');
      target.focus();
     target.scrollIntoView({
  behavior: this.reducedMotion() ? 'auto' : 'smooth',
  block: 'start'
});
    }

    this.isOpen.set(false);
  }

  // APPLY ALL SETTINGS
private applySettings() {
  const root = document.documentElement;

  // Text scaling will be handled separately.
// Global accessibility text scaling
root.style.fontSize = `${this.textSize()}%`;

  const classes: Record<string, boolean> = {
    'a11y-high-contrast': this.highContrast(),
    'a11y-highlight-links': this.highlightLinks(),
    'a11y-readable-font': this.readableFont(),
    'a11y-still': this.reducedMotion(),
    'a11y-text-spacing': this.textSpacing(),
    'a11y-line-height': this.lineHeight(),
    'a11y-dyslexia-font': this.dyslexiaFont(),
    'a11y-dark-mode': this.darkMode(),
    'a11y-invert-colors': this.invertColors(),
    'a11y-low-saturation': this.lowSaturation(),
    'a11y-hide-images': this.hideImages(),
    'a11y-large-cursor': this.largeCursor(),
    'a11y-highlight-headings': this.highlightHeadings(),
    'a11y-highlight-focus': this.highlightFocus(),
    'a11y-reading-guide': this.readingGuide(),
   'a11y-align-left': this.textAlign() === 'left',
'a11y-align-center': this.textAlign() === 'center',
'a11y-align-right': this.textAlign() === 'right',
  };

  Object.entries(classes).forEach(([name, enabled]) => {
    root.classList.toggle(name, enabled);
  });

  this.saveSettings();
}

  private saveSettings() {
    try {
      const settings = {
        textSize: this.textSize(),
        textSpacing: this.textSpacing(),
        lineHeight: this.lineHeight(),
        textAlign: this.textAlign(),
        readableFont: this.readableFont(),
        dyslexiaFont: this.dyslexiaFont(),
        highContrast: this.highContrast(),
        darkMode: this.darkMode(),
        invertColors: this.invertColors(),
        lowSaturation: this.lowSaturation(),
        hideImages: this.hideImages(),
        largeCursor: this.largeCursor(),
        highlightLinks: this.highlightLinks(),
        highlightHeadings: this.highlightHeadings(),
        highlightFocus: this.highlightFocus(),
        reducedMotion: this.reducedMotion(),
        readingGuide: this.readingGuide(),
      };

      localStorage.setItem(this.storageKey, JSON.stringify(settings));
    } catch {
      // Accessibility controls continue working if storage is unavailable.
    }
  }

  private loadSettings() {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (!saved) return;

      const settings = JSON.parse(saved);

      if (typeof settings.textSize === 'number') {
        this.textSize.set(Math.min(150, Math.max(80, settings.textSize)));
      }

      const booleanSettings = [
        'textSpacing', 'lineHeight', 'readableFont', 'dyslexiaFont',
        'highContrast', 'darkMode', 'invertColors', 'lowSaturation',
        'hideImages', 'largeCursor', 'highlightLinks',
        'highlightHeadings', 'highlightFocus', 'reducedMotion',
        'readingGuide',
      ] as const;

      for (const key of booleanSettings) {
        if (typeof settings[key] === 'boolean') {
          this[key].set(settings[key]);
        }
      }

if (['left', 'center', 'right'].includes(settings.textAlign)) {
  this.textAlign.set(settings.textAlign);
}

// Prevent conflicting colour modes after loading saved settings.
if (this.highContrast()) {
  this.darkMode.set(false);
  this.invertColors.set(false);
} else if (this.darkMode()) {
  this.invertColors.set(false);
}

this.applySettings();
    } catch {
      // Ignore invalid or unavailable saved preferences.
    }
  }

  resetAll() {
    
    this.stopSpeaking();

    this.textSize.set(100);
    this.textSpacing.set(false);
    this.lineHeight.set(false);
    this.textAlign.set('default');
    this.readableFont.set(false);
    this.dyslexiaFont.set(false);

    this.highContrast.set(false);
    this.darkMode.set(false);
    this.invertColors.set(false);
    this.lowSaturation.set(false);
    this.hideImages.set(false);
    this.largeCursor.set(false);

    this.highlightLinks.set(false);
    this.highlightHeadings.set(false);
    this.highlightFocus.set(false);

    this.reducedMotion.set(false);
    this.readingGuide.set(false);

    this.applySettings();
  }

  @HostListener('document:keydown.escape')
  closeOnEscape() {
    this.isOpen.set(false);
  }
}
