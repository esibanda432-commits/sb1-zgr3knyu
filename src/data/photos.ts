export const img = (id: string, w = 1800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

// Banner / blog photos (Unsplash). Each has a backup so a broken link falls back gracefully.
export const PHOTOS = {
  team: [img('photo-1781246212288-7fa538344718'), img('photo-1572021335469-31706a17aaef')],
  meeting: [img('photo-1758518730151-cf64fddb4f0a'), img('photo-1603202662747-00e33e7d1468')],
  handshake: [img('photo-1758518730384-be3d205838e8'), img('photo-1758518730151-cf64fddb4f0a')],
  colleagues: [img('photo-1758873268663-5a362616b5a7'), img('photo-1781246212288-7fa538344718')],
  celebrate: [img('photo-1758873269317-51888e824b28'), img('photo-1758873268663-5a362616b5a7')],
  table: [img('photo-1603202662747-00e33e7d1468'), img('photo-1572021335469-31706a17aaef')],
  ai: [img('photo-1675557009875-436f71457475'), img('photo-1758518730151-cf64fddb4f0a')],
};
