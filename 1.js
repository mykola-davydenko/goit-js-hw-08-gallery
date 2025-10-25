const galleryItems = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/himilayan-blue-poppy-4202825_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];

const gallery = document.querySelector('.js-gallery');
const viewer = document.querySelector('.js-viewer');
const viewerImg = document.querySelector('.viewer__img');
const overlay = document.querySelector('.viewer__overlay');
const closeBtn = document.querySelector('[data-action="close-viewer"]');

function createMarkup(items) {
  return items
    .map(
      ({ preview, original, description }) => `
    <li class="gallery__item">
      <a class="gallery__link" href="${original}">
        <img class="gallery__img" src="${preview}" data-src="${original}" alt="${description}">
      </a>
    </li>
  `
    )
    .join('');
}

gallery.innerHTML = createMarkup(galleryItems);

gallery.addEventListener('click', e => {
  e.preventDefault();
  if (e.target.nodeName !== 'IMG') return;
  openViewer(e.target.dataset.src, e.target.alt);
});

function openViewer(src, alt) {
  viewer.classList.add('is-open');
  viewerImg.src = src;
  viewerImg.alt = alt;
  window.addEventListener('keydown', onEsc);
  window.addEventListener('keydown', onArrow);
}

closeBtn.addEventListener('click', closeViewer);
overlay.addEventListener('click', closeViewer);

function closeViewer() {
  viewer.classList.remove('is-open');
  viewerImg.src = '';
  viewerImg.alt = '';
  window.removeEventListener('keydown', onEsc);
  window.removeEventListener('keydown', onArrow);
}

function onEsc(e) {
  if (e.code === 'Escape') closeViewer();
}

function onArrow(e) {
  if (e.code !== 'ArrowLeft' && e.code !== 'ArrowRight') return;

  const current = galleryItems.findIndex(i => i.original === viewerImg.src);
  let newIndex = current;

  if (e.code === 'ArrowRight') newIndex = (current + 1) % galleryItems.length;
  if (e.code === 'ArrowLeft') newIndex = (current - 1 + galleryItems.length) % galleryItems.length;

  viewerImg.src = galleryItems[newIndex].original;
  viewerImg.alt = galleryItems[newIndex].description;
}
