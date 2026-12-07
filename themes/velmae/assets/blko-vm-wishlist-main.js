const keys = ['blko-wishlist', 'blko-wishlist-variants', 'blko:wishlist:v1'];

function read(key) {
  try { return JSON.parse(localStorage.getItem(key)); }
  catch { return null; }
}

function savedItems() {
  const handles = read(keys[0]);
  const variants = read(keys[1]);
  const legacy = read(keys[2]);
  const entries = new Map();
  const add = (handle, variant = '') => {
    if (typeof handle !== 'string' || !/^[a-z0-9][a-z0-9-]*$/i.test(handle)) return;
    if (!entries.has(handle)) entries.set(handle, new Set());
    if (variant && /^\d+$/.test(String(variant))) entries.get(handle).add(String(variant));
  };
  for (const entry of Array.isArray(handles) ? handles : []) {
    if (typeof entry !== 'string') continue;
    const [handle, variant] = entry.split(':', 2);
    add(handle, variant);
    const ids = variants?.[handle];
    if (Array.isArray(ids)) ids.forEach(id => add(handle, id));
  }
  for (const item of Array.isArray(legacy) ? legacy : []) {
    add(item?.handle || item?.url?.match?.(/\/products\/([^/?#]+)/)?.[1], item?.variantId);
  }
  return entries;
}

function element(tag, attributes = {}, children = []) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
  node.append(...children);
  return node;
}

if (!customElements.get('blko-vm-wishlist-page')) {
  customElements.define('blko-vm-wishlist-page', class extends HTMLElement {
    #lifecycle;
    #request;
    #cache = new Map();
    #root;

    connectedCallback() {
      this.#lifecycle?.abort();
      this.#lifecycle = new AbortController();
      this.#root = new URL(this.dataset.root.replace(/\/?$/, '/'), location.origin);
      const options = { signal: this.#lifecycle.signal };
      document.addEventListener('blko:wishlist', this.#render, options);
      window.addEventListener('storage', event => {
        if (event.key === null || keys.includes(event.key)) this.#render();
      }, options);
      this.#render();
    }

    disconnectedCallback() {
      this.#request?.abort();
      this.#lifecycle?.abort();
    }

    async #product(handle, signal) {
      if (this.#cache.has(handle)) return this.#cache.get(handle);
      const response = await fetch(new URL('products/' + handle + '.js', this.#root), { signal });
      if (response.status === 404) return null;
      if (!response.ok) throw new Error('Wishlist product request failed');
      const product = await response.json();
      this.#cache.set(handle, product);
      return product;
    }

    #render = async () => {
      this.#request?.abort();
      this.#request = new AbortController();
      const { signal } = this.#request;
      const list = this.querySelector('[data-list]');
      const status = this.querySelector('[data-list-status]');
      const empty = this.querySelector('[data-empty]');
      const entries = [...savedItems()];
      empty.hidden = true;
      status.textContent = entries.length ? 'Loading saved items…' : '';
      const rows = await Promise.allSettled(entries.map(async ([handle, ids]) => {
        const product = await this.#product(handle, signal);
        if (!product || !ids.size) return [this.#row(handle, product)];
        return [...ids].map(id => this.#row(handle, product, id));
      }));
      if (signal.aborted) return;
      const hadFocus = list.contains(document.activeElement);
      list.replaceChildren(...rows.flatMap(result => result.status === 'fulfilled' ? result.value : []));
      if (rows.some(result => result.status === 'rejected')) {
        const retry = element('button', { type: 'button', class: 'blko-vm-button blko-vm-button--outline' }, ['Retry']);
        retry.addEventListener('click', this.#render);
        status.replaceChildren('Some saved items could not load. ', retry);
      } else {
        status.textContent = '';
        empty.hidden = entries.length > 0;
      }
      if (hadFocus) (list.querySelector('a, button') || empty.querySelector('a') || status.querySelector('button'))?.focus();
    };

    #row(handle, product, savedId = '') {
      const variants = product?.variants || [];
      const selected = variants.find(variant => String(variant.id) === savedId);
      const title = product?.title || handle.replaceAll('-', ' ');
      const href = new URL('products/' + handle, this.#root);
      if (selected) href.searchParams.set('variant', selected.id);
      const row = element('li');
      const image = selected?.featured_image?.src || product?.featured_image;
      if (image) row.append(element('img', { src: image, alt: '', width: '72', height: '80', loading: 'lazy' }));
      const description = element('div', {}, [
        product ? element('a', { href, class: 'blko-vm-link' }, [title]) : element('span', {}, [title])
      ]);
      if (selected && selected.title !== 'Default Title') description.append(element('span', { class: 'blko-vm-p7-shade' }, [selected.title]));
      const controls = element('div', { class: 'blko-vm-p7-actions' });
      const purchasable = selected || (!savedId && variants.length === 1 ? variants[0] : null);
      if (!product || (savedId && !selected) || (purchasable && !purchasable.available) || product.available === false) {
        description.append(element('span', { class: 'blko-vm-small' }, ['Currently unavailable']));
      } else if (purchasable && !product.requires_selling_plan) {
        controls.append(element('form', { method: 'post', action: new URL('cart/add', this.#root), 'data-vm-cart-add': '' }, [
          element('input', { type: 'hidden', name: 'id', value: purchasable.id }),
          element('input', { type: 'hidden', name: 'quantity', value: '1' }),
          element('button', { type: 'submit', class: 'blko-vm-button', 'data-added': 'Added' }, [selected ? 'Add saved shade' : 'Add to bag']),
          element('span', { role: 'status', 'data-cart-status': '', 'data-error': 'Could not add this item. Try again.' })
        ]));
      } else {
        controls.append(element('a', { href, class: 'blko-vm-button' }, ['View product']));
      }
      controls.append(element('blko-vm-wish-heart', {
        'data-handle': handle, 'data-variant': savedId, 'data-remove-label': 'Remove ' + (selected?.title || title),
        'data-save-label': 'Save ' + title, 'data-error': 'Sign in to update saved items.'
      }, [
        element('button', { type: 'button', class: 'blko-vm-button blko-vm-button--outline', hidden: '' }, ['Remove']),
        element('span', { role: 'status', class: 'blko-vm-small' })
      ]));
      row.append(description, controls);
      return row;
    }
  });
}
