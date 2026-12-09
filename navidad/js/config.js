/**
 * Global configuration for the Holiday Card minisite.
 *
 * TWO WAYS TO MANAGE PERSONAL VS CLIENT (CARNAVAL STUDIOS):
 * 1. Single hosting, two routes (works out of the box):
 *    - Personal ("Familia Menendez"):   /
 *    - Client   ("Carnaval Studios"):   /clientes/   (or /?m=pro)
 * 2. Two completely independent deployments from the same code:
 *    - Set DEFAULT_MODE to 'client' on the client deployment,
 *      and keep 'personal' on the personal deployment.
 */

export const SITE_CONFIG = {
  DEFAULT_MODE: 'client', // 'personal' | 'client'
  YEAR_CLOSING: 2026,
  YEAR_NEXT: 2027,
  PERSONAL_SIGNATURE: 'Familia Menendez',
  CLIENT_NAME: 'Carnaval Studios',
  LOGOS: {
    darkBg: 'LogoWHITE.png',
    lightBg: 'LogoBLACK.png',
  },
};

export function resolveRuntimeConfig() {
  const boot = window.CARD_BOOT || {};
  const params = new URLSearchParams(window.location.search);
  const modeParam = (params.get('m') || params.get('mode') || '').toLowerCase();

  let mode = boot.mode || SITE_CONFIG.DEFAULT_MODE;
  if (modeParam === 'pro' || modeParam === 'client' || modeParam === 'clientes' || params.get('c') === '1') {
    mode = 'client';
  } else if (modeParam === 'personal' || modeParam === 'family') {
    mode = 'personal';
  }

  const assetBase = boot.assetBase || './';
  const isAdmin = params.get('admin') === '1';

  return {
    mode,
    isClient: mode === 'client',
    isStandalone: Boolean(boot.standalone),
    isAdmin,
    assetBase,
    logos: {
      darkBg: `${assetBase}${SITE_CONFIG.LOGOS.darkBg}`,
      lightBg: `${assetBase}${SITE_CONFIG.LOGOS.lightBg}`,
    },
    personalSignature: SITE_CONFIG.PERSONAL_SIGNATURE,
    clientName: SITE_CONFIG.CLIENT_NAME,
  };
}
