/** Project and page photography. Files: assets/photos/<name>.jpg (1600x1120); credits: credits.html. */
import { html } from '../html.js';

export function photo(name, alt) {
  return html`<img class="art" src="assets/photos/${name}.jpg" alt="${alt}" width="1600" height="1120">`;
}
