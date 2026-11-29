import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, BaseRouteReuseStrategy } from '@angular/router';

/**
 * Reuse a page only when its route and its parameters are the same. The article
 * form reads its article id once, so going from one article's edit page to
 * another's (browser Back after saving a new article) must build a new form, or
 * it would show and save the previous article under the new URL.
 */
@Injectable({ providedIn: 'root' })
export class KbRouteReuseStrategy extends BaseRouteReuseStrategy {
  override shouldReuseRoute(future: ActivatedRouteSnapshot, curr: ActivatedRouteSnapshot): boolean {
    if (future.routeConfig !== curr.routeConfig) return false;
    const a = future.params;
    const b = curr.params;
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => a[k] === b[k]);
  }
}
