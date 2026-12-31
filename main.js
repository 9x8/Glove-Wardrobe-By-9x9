export default async function (game, mod) {
  const choices = [
    // Alpinestars: five matching glove and sleeve sets.
    { id: 'astar-white', brand: 'Alpinestars', name: 'A* White Gauntlet', image: 'preview-astar-white.jpg', gloves: 'white-gloves.png', sleeves: 'white-sleeves.png', detail: 'Bright white gauntlets with the original white racing sleeve.', swatch: '#f4f4f1' },
    { id: 'astar-red-white', brand: 'Alpinestars', name: 'A* Red & White', image: 'preview-astar-red-white.jpg', gloves: 'red-white-gloves.png', sleeves: 'red-white-sleeves.png', detail: 'The original red and white set, kept as the mapping reference.', swatch: '#cb2330' },
    { id: 'astar-black-red', brand: 'Alpinestars', name: 'A* Blackline Red', image: 'preview-astar-black-red.jpg', gloves: 'red-white-gloves.png', sleeves: 'red-white-sleeves.png', detail: 'Black leather panels with sharp red race accents.', swatch: '#252a32', glovePalette: { sourceHue: 'red', accent: '#d32232', leather: '#252a32' }, sleevePalette: { sourceHue: 'red', accent: '#d32232', leather: '#252a32' } },
    { id: 'astar-blue-white', brand: 'Alpinestars', name: 'A* Blue Shift', image: 'preview-astar-blue.jpg', gloves: 'red-white-gloves.png', sleeves: 'red-white-sleeves.png', detail: 'Blue is the main leather color with white trim and stitching.', swatch: '#2859b5', glovePalette: { sourceHue: 'red', accent: '#f1f3f5', leather: '#2859b5' }, sleevePalette: { sourceHue: 'red', accent: '#f1f3f5', leather: '#2859b5' } },
    { id: 'astar-green-white', brand: 'Alpinestars', name: 'A* Bright Green', image: 'preview-astar-green.jpg', gloves: 'red-white-gloves.png', sleeves: 'red-white-sleeves.png', detail: 'Bright racing green is the main glove and sleeve color with white trim.', swatch: '#22c84b', glovePalette: { sourceHue: 'red', accent: '#f2f4ef', leather: '#22c84b' }, sleevePalette: { sourceHue: 'red', accent: '#f2f4ef', leather: '#22c84b' } },

    // Dainese: the logo map follows the same UV placement used by the red Alpinestars set.
    { id: 'dainese-red-white', brand: 'Dainese', name: 'Dainese Rosso Bianco', image: 'preview-dainese-red-white.jpg', gloves: 'dainese-gloves.png', sleeves: 'dainese-sleeves.png', detail: 'Red and white gauntlets with Dainese shield marks on the gloves and arms.', swatch: '#c82432' },
    { id: 'dainese-black-red', brand: 'Dainese', name: 'Dainese Black / Red', image: 'preview-dainese-black-red.jpg', gloves: 'dainese-gloves.png', sleeves: 'dainese-sleeves.png', detail: 'Dark leather with bright red panels and matching sleeve details.', swatch: '#252a32', glovePalette: { sourceHue: 'red', accent: '#d32332', leather: '#252a32' }, sleevePalette: { sourceHue: 'red', accent: '#d32332', leather: '#252a32' } },
    { id: 'dainese-white-black', brand: 'Dainese', name: 'Dainese White / Black', image: 'preview-dainese-white-black.jpg', gloves: 'dainese-gloves.png', sleeves: 'dainese-sleeves.png', detail: 'Clean white leather with understated charcoal accents.', swatch: '#383c43', glovePalette: { sourceHue: 'red', accent: '#41464e', leather: '#f1f1ef' }, sleevePalette: { sourceHue: 'red', accent: '#41464e', leather: '#f1f1ef' } },
    { id: 'dainese-blue-white', brand: 'Dainese', name: 'Dainese Ice Blue', image: 'preview-dainese-blue.jpg', gloves: 'dainese-gloves.png', sleeves: 'dainese-sleeves.png', detail: 'Blue is the main leather color with white racing trim.', swatch: '#3679ad', glovePalette: { sourceHue: 'red', accent: '#f1f2f3', leather: '#3679ad' }, sleevePalette: { sourceHue: 'red', accent: '#f1f2f3', leather: '#3679ad' } },
    { id: 'dainese-green-white', brand: 'Dainese', name: 'Dainese Track Green', image: 'preview-dainese-green.jpg', gloves: 'dainese-gloves.png', sleeves: 'dainese-sleeves.png', detail: 'Rich green is the main color with white and charcoal details.', swatch: '#267148', glovePalette: { sourceHue: 'red', accent: '#f2f3ef', leather: '#267148' }, sleevePalette: { sourceHue: 'red', accent: '#f2f3ef', leather: '#267148' } },

    // RST: same glove atlas scale and orientation, with mirrored artwork corrected for the game.
    { id: 'rst-red-white', brand: 'RST', name: 'RST Redline', image: 'preview-rst-red-white.jpg', gloves: 'rst-gloves.png', sleeves: 'rst-sleeves.png', detail: 'White and red RST gauntlets with matching arm logos.', swatch: '#c62432' },
    { id: 'rst-black-red', brand: 'RST', name: 'RST Night Run', image: 'preview-rst-black-red.jpg', gloves: 'rst-gloves.png', sleeves: 'rst-sleeves.png', detail: 'Black leather, red trim and contrasting RST marks.', swatch: '#252a32', glovePalette: { sourceHue: 'red', accent: '#d32332', leather: '#252a32' }, sleevePalette: { sourceHue: 'red', accent: '#d32332', leather: '#252a32' } },
    { id: 'rst-blue-white', brand: 'RST', name: 'RST Blue / White', image: 'preview-rst-blue.jpg', gloves: 'rst-gloves.png', sleeves: 'rst-sleeves.png', detail: 'RST blue is the main glove and sleeve color with white details.', swatch: '#2864b8', glovePalette: { sourceHue: 'red', accent: '#f2f3f2', leather: '#2864b8' }, sleevePalette: { sourceHue: 'red', accent: '#f2f3f2', leather: '#2864b8' } },
    { id: 'rst-green-black', brand: 'RST', name: 'RST Greenline', image: 'preview-rst-green.jpg', gloves: 'rst-gloves.png', sleeves: 'rst-sleeves.png', detail: 'RST green is the main color with black protective details.', swatch: '#26a34a', glovePalette: { sourceHue: 'red', accent: '#16191b', leather: '#26a34a' }, sleevePalette: { sourceHue: 'red', accent: '#16191b', leather: '#26a34a' } },
    { id: 'rst-black-gold', brand: 'RST', name: 'RST Goldline', image: 'preview-rst-gold.jpg', gloves: 'rst-gloves.png', sleeves: 'rst-sleeves.png', detail: 'Warm metallic gold is the main color with black stitching and trim.', swatch: '#c49a34', glovePalette: { sourceHue: 'red', accent: '#17191c', leather: '#c49a34' }, sleevePalette: { sourceHue: 'red', accent: '#17191c', leather: '#c49a34' } },

    // Generic clothing uses a brand-free glove atlas and a fabric-textured hoodie sleeve atlas.
    { id: 'generic-forest', brand: 'Generic Clothing', name: 'Forest Work Hoodie', image: 'preview-generic-forest.jpg', gloves: 'generic-gloves.png', sleeves: 'generic-sleeves.png', detail: 'Green and white normal gloves with the forest cotton work hoodie.', swatch: '#28583b' },
    { id: 'generic-hi-vis', brand: 'Generic Clothing', name: 'Hi-Vis Work Hoodie', image: 'generic-hivis-preview.jpg', gloves: 'generic-hivis-gloves.png', sleeves: 'generic-hivis-sleeves.png', detail: 'Fluorescent safety gloves and a high-vis cotton hoodie with reflective bands.', swatch: '#e0e524' },
    { id: 'generic-navy', brand: 'Generic Clothing', name: 'Navy Zip Hoodie', image: 'generic-navy-preview.jpg', gloves: 'generic-navy-gloves.png', sleeves: 'generic-navy-sleeves.png', detail: 'Brown leather gloves paired with a deep navy cotton zip-hoodie sleeve.', swatch: '#263f6a' },
    { id: 'generic-charcoal', brand: 'Generic Clothing', name: 'Charcoal Knit Sweater', image: 'generic-charcoal-preview.jpg', gloves: 'generic-charcoal-gloves.png', sleeves: 'generic-charcoal-sleeves.png', detail: 'Dark charcoal leather gloves with a visibly knitted sweater sleeve.', swatch: '#4a4e55' },
    { id: 'generic-rust', brand: 'Generic Clothing', name: 'Rust Work Sweatshirt', image: 'generic-rust-preview.jpg', gloves: 'generic-rust-gloves.png', sleeves: 'generic-rust-sleeves.png', detail: 'Rust and tan leather gloves with a rust work sweatshirt and elbow patches.', swatch: '#a34a39' }
  ];

  const textures = new Map();
  let original = null;
  let current = null;
  let currentTextures = null;
  let startupError = '';

  function skinSlots() {
    const slots = game.get('skinu.SK');
    const skinOn = game.get('skinu.skinOn');
    if (!slots?.gloves?.t || !slots?.hoodie?.t || typeof skinOn !== 'function') {
      throw new Error('This game version does not expose the glove and sleeve skin slots.');
    }
    return { slots, skinOn };
  }

  function colorTuple(hex) {
    const value = String(hex || '#ffffff').replace('#', '');
    const full = value.length === 3 ? value.split('').map(part => part + part).join('') : value;
    return [0, 2, 4].map(index => parseInt(full.slice(index, index + 2), 16) || 0);
  }

  function tintedPixel(r, g, b, target, reference) {
    const light = (r * 0.30 + g * 0.59 + b * 0.11) / reference;
    const shade = Math.max(0.12, Math.min(1.6, light));
    return target.map(channel => Math.max(0, Math.min(255, Math.round(channel * shade))));
  }

  function recolor(canvas, palette) {
    if (!palette || !canvas?.getContext) return canvas;
    try {
      const context = canvas.getContext('2d', { willReadFrequently: true });
      const frame = context.getImageData(0, 0, canvas.width, canvas.height);
      const pixels = frame.data;
      const accent = palette.accent ? colorTuple(palette.accent) : null;
      const leather = palette.leather ? colorTuple(palette.leather) : null;
      const material = palette.material ? colorTuple(palette.material) : accent;
      for (let index = 0; index < pixels.length; index += 4) {
        const r = pixels[index];
        const g = pixels[index + 1];
        const b = pixels[index + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const spread = max - min;
        const sourceHue = palette.sourceHue || 'red';
        const isRed = sourceHue === 'red' && r > g * 1.32 && r > b * 1.32 && r - g > 27;
        const isGreen = sourceHue === 'green' && g > r * 1.12 && g > b * 1.08 && g - r > 10;
        if ((isRed || isGreen) && material) {
          const mapped = tintedPixel(r, g, b, material, sourceHue === 'green' ? 65 : 150);
          pixels[index] = mapped[0]; pixels[index + 1] = mapped[1]; pixels[index + 2] = mapped[2];
        } else if (leather && max > 135 && spread < 72) {
          const mapped = tintedPixel(r, g, b, leather, 222);
          pixels[index] = mapped[0]; pixels[index + 1] = mapped[1]; pixels[index + 2] = mapped[2];
        }
      }
      context.putImageData(frame, 0, 0);
    } catch (error) {
      // If a game build blocks canvas pixel access, the untinted base still loads normally.
    }
    return canvas;
  }

  function prepareTexture(texture) {
    texture.wrapS = game.three.RepeatWrapping;
    texture.wrapT = game.three.RepeatWrapping;
    texture.anisotropy = 8;
    texture.flipY = true;
    texture.needsUpdate = true;
    return texture;
  }

  function releaseUnusedTextures(active) {
    const keep = new Set(active);
    for (const [key, texture] of textures) {
      if (keep.has(texture)) continue;
      texture.dispose?.();
      textures.delete(key);
    }
  }

  async function loadTexture(file, template, palette) {
    const paletteKey = palette ? JSON.stringify(palette) : 'base';
    const key = file + '|' + paletteKey;
    if (textures.has(key)) return textures.get(key);

    const clean = game.get('skins.clean');
    let canvas = null;
    if (typeof clean === 'function') {
      try {
        canvas = await clean(mod.url(file), template, 2048, 1024);
      } catch (error) {
        canvas = null;
      }
    }

    if (!canvas && !palette) {
      const texture = prepareTexture(await game.texture(file));
      textures.set(key, texture);
      return texture;
    }

    if (!canvas) {
      const source = await game.texture(file);
      const image = source?.image;
      if (!image || typeof document === 'undefined') {
        textures.set(key, prepareTexture(source));
        return source;
      }
      canvas = document.createElement('canvas');
      canvas.width = image.width || 2048;
      canvas.height = image.height || 1024;
      canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
      source.dispose?.();
    }

    recolor(canvas, palette);
    const texture = prepareTexture(new game.three.CanvasTexture(canvas));
    if (game.three.SRGBColorSpace) texture.colorSpace = game.three.SRGBColorSpace;
    textures.set(key, texture);
    return texture;
  }

  async function apply(choice) {
    const { slots, skinOn } = skinSlots();
    if (!original) {
      original = {
        gloves: slots.gloves.t.value,
        sleeves: slots.hoodie.t.value
      };
    }

    const [gloves, sleeves] = await Promise.all([
      loadTexture(choice.gloves, 'gloves.png', choice.glovePalette),
      loadTexture(choice.sleeves, 'hoodie.png', choice.sleevePalette)
    ]);

    slots.gloves.t.value = gloves;
    slots.hoodie.t.value = sleeves;
    skinOn('gloves', true);
    skinOn('hoodie', true);
    current = choice;
    currentTextures = { gloves, sleeves };
    releaseUnusedTextures([gloves, sleeves]);
    mod.save('selectedGloves', choice.id);
  }

  async function restore() {
    if (!original || !current || !currentTextures) return;
    try {
      const { slots, skinOn } = skinSlots();
      if (slots.gloves.t.value === currentTextures.gloves) {
        slots.gloves.t.value = original.gloves || null;
        skinOn('gloves', !!original.gloves);
      }
      if (slots.hoodie.t.value === currentTextures.sleeves) {
        slots.hoodie.t.value = original.sleeves || null;
        skinOn('hoodie', !!original.sleeves);
      }
    } catch (error) {
      // The game may already have removed the skin slots while this mod is leaving.
    }
    for (const texture of textures.values()) texture.dispose?.();
    textures.clear();
    currentTextures = null;
  }

  const saved = choices.find(choice => choice.id === mod.load('selectedGloves', ''));
  if (saved) {
    try {
      await apply(saved);
    } catch (error) {
      startupError = String(error.message || error);
    }
  }

  game.on('start', () => {
    const choice = choices.find(item => item.id === mod.load('selectedGloves', ''));
    if (choice) apply(choice).catch(error => {
      startupError = String(error.message || error);
    });
  });
  mod.onOff(restore);

  game.add.page({
    name: 'Gloves',
    open(element) {
      element.innerHTML =
        '<section style="max-width:1040px;margin:0 auto;padding:18px;color:#f4f6fa;background:#10141b;border-radius:14px;font-family:system-ui,sans-serif;box-sizing:border-box;">' +
        '<header style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;margin:0 0 8px;flex-wrap:wrap;">' +
        '<h2 style="margin:0;font-size:25px;color:#fff;">Glove Wardrobe</h2>' +
        '<strong style="color:#d3d9e2;font-size:15px;white-space:nowrap;">By - @9x9.</strong></header>' +
        '<p style="margin:0 0 4px;color:#fff;font-size:15px;font-weight:700;">Active: <span data-active style="font-weight:500;color:#c4ccd8;">None</span></p>' +
        '<p data-status style="margin:0 0 14px;color:#aeb8c6;font-size:13px;min-height:18px;">Select a set below to wear it.</p>' +
        '<h3 style="margin:0 0 9px;font-size:16px;color:#fff;">Brands</h3>' +
        '<div data-brand-row style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;"></div>' +
        '<div data-card-grid style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start;"></div>' +
        '</section>';

      const status = element.querySelector('[data-status]');
      const activeLabel = element.querySelector('[data-active]');
      const brandRow = element.querySelector('[data-brand-row]');
      const cardGrid = element.querySelector('[data-card-grid]');
      const brands = ['All', 'Alpinestars', 'Dainese', 'RST', 'Generic Clothing'];
      let activeBrand = 'All';

      function markSelected(id) {
        for (const choice of choices) {
          const card = element.querySelector('[data-card="' + choice.id + '"]');
          const button = element.querySelector('[data-glove="' + choice.id + '"]');
          if (!card || !button) continue;
          const selected = choice.id === id;
          card.style.borderColor = selected ? '#ec2638' : '#343b48';
          button.textContent = selected ? 'Selected' : 'Wear this set';
          button.setAttribute('aria-pressed', String(selected));
        }
        if (id) {
          const selected = choices.find(choice => choice.id === id);
          activeLabel.textContent = selected ? selected.name : 'None';
          status.textContent = '';
        } else {
          activeLabel.textContent = 'None';
          status.textContent = 'Select a set below to wear it.';
        }
      }

      function showCards() {
        const visible = choices.filter(choice => activeBrand === 'All' || choice.brand === activeBrand);
        cardGrid.innerHTML = visible.map(choice =>
          '<article data-card="' + choice.id + '" style="background:#1b2029;border:1px solid #343b48;border-radius:12px;padding:10px;overflow:hidden;min-width:0;">' +
          '<img src="' + mod.url(choice.image) + '" alt="' + choice.name + ' in game" loading="lazy" style="display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px;background:#0b0e13;">' +
          '<div style="display:flex;align-items:center;gap:8px;margin-top:10px;">' +
          '<span aria-hidden="true" style="display:inline-block;width:15px;height:15px;border-radius:50%;background:' + choice.swatch + ';border:1px solid #ffffff88;box-shadow:0 0 0 2px #10141b;"></span>' +
          '<h3 style="margin:0;font-size:17px;color:#fff;line-height:1.3;">' + choice.name + '</h3></div>' +
          '<p style="margin:7px 0 10px;color:#bfc6d1;font-size:13px;min-height:36px;line-height:1.4;">' + choice.detail + '</p>' +
          '<button type="button" data-glove="' + choice.id + '" style="width:100%;padding:9px 8px;border:0;border-radius:8px;background:#c92432;color:#fff;font-weight:700;cursor:pointer;">Wear this set</button>' +
          '</article>'
        ).join('');

        markSelected(current?.id || '');
        if (startupError && !current) status.textContent = 'Could not apply the saved set: ' + startupError;

        for (const button of Array.from(cardGrid.querySelectorAll('[data-glove]'))) {
          button.addEventListener('click', async () => {
            const choice = choices.find(item => item.id === button.dataset.glove);
            if (!choice) return;
            const buttons = Array.from(cardGrid.querySelectorAll('[data-glove]'));
            for (const item of buttons) item.disabled = true;
            status.textContent = 'Switching to ' + choice.name + '...';
            try {
              await apply(choice);
              startupError = '';
              markSelected(choice.id);
            } catch (error) {
              startupError = String(error.message || error);
              status.textContent = 'Could not apply this set: ' + startupError;
            } finally {
              for (const item of buttons) item.disabled = false;
            }
          });
        }
      }

      function showBrands() {
        brandRow.innerHTML = brands.map(brand => {
          const count = brand === 'All' ? choices.length : choices.filter(choice => choice.brand === brand).length;
          return '<button type="button" data-brand="' + brand + '" style="padding:8px 13px;border:1px solid ' +
            (brand === activeBrand ? '#ec2638' : '#414956') + ';border-radius:18px;background:' +
            (brand === activeBrand ? '#c92432' : '#1b2029') + ';color:#fff;font-weight:700;cursor:pointer;">' + brand + ' <span style="opacity:.72;font-weight:500;">' + count + '</span></button>';
        }).join('');
        for (const button of Array.from(brandRow.querySelectorAll('[data-brand]'))) {
          button.addEventListener('click', () => {
            activeBrand = button.dataset.brand;
            showBrands();
            showCards();
          });
        }
      }

      showBrands();
      showCards();
    }
  });
}
