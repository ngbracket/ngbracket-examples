import { Injectable, inject } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

/** Each page's own name first, then the app's, so tabs and screen readers tell pages apart. */
@Injectable({ providedIn: 'root' })
export class KbTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const page = this.buildTitle(snapshot);
    this.title.setTitle(page ? `${page} — Almanac` : 'Almanac — Knowledge Base');
  }
}
