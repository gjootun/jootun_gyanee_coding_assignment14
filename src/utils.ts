// Opens a link in a new tab without giving that tab access to this one
export const openLink = (url: string) => {
  window.open(url, '_blank', 'noopener,noreferrer');
};
