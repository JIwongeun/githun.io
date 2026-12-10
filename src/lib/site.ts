export function sitePath(path = '') {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');
}

export const imagePath = (cover: string) => sitePath('images/' + cover + '.webp');
export const publicCvPath = sitePath('documents/Wongeun-Ji-CV.pdf');
