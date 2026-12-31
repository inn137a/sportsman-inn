/** Photos load from the current live site. After running `npm run images`, set this to ''. */
// export const ASSET_BASE = 'https://sportsmaninnplymouth.com/';
// export const asset = (path: string) => ASSET_BASE + path;
// export const img = (name: string) => asset(`assets/images/${name}.webp`);
// export const upload = (folder: string, name: string, ext = 'webp') =>
//   asset(`uploads/${folder}/${name}.${ext}`);



/** Load images from the local Angular public folder. */
export const ASSET_BASE = '';

export const asset = (path: string) => `${ASSET_BASE}/${path}`;

export const img = (name: string) => asset(`assets/images/${name}.webp`);

export const upload = (folder: string, name: string, ext = 'webp') =>
  asset(`uploads/${folder}/${name}.${ext}`);
