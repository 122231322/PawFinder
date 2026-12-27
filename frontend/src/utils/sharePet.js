export function buildPetListingUrl(pet, originOverride) {
  const petId = pet?.id || pet?._id;
  if (!petId) return '';

  const origin =
    originOverride ||
    (typeof window !== 'undefined' ? window.location.origin : '');

  return `${origin}/pets/${encodeURIComponent(String(petId))}`;
}

export async function copyTextFallback(text) {
  if (
    typeof navigator !== 'undefined' &&
    navigator.clipboard &&
    typeof navigator.clipboard.writeText === 'function'
  ) {
    await navigator.clipboard.writeText(text);
    return true;
  }

  if (typeof document !== 'undefined') {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (copied) return true;
  }

  throw new Error('Copy is not supported in this browser.');
}

export async function sharePetListing(pet, { nav = typeof navigator !== 'undefined' ? navigator : undefined } = {}) {
  const url = buildPetListingUrl(pet);
  if (!url) {
    throw new Error('Unable to generate pet listing link.');
  }

  const petName = pet?.name || 'this pet';
  const shareData = {
    title: `Meet ${petName} on PawFinder`,
    text: `Check out ${petName}${pet?.species ? ` (${pet.species})` : ''} on PawFinder!`,
    url,
  };

  if (nav && typeof nav.share === 'function') {
    try {
      await nav.share(shareData);
      return { method: 'native', url };
    } catch (error) {
      if (error?.name === 'AbortError') {
        return { method: 'cancelled', url };
      }
      // Fall back to copy-link if native share fails
    }
  }

  await copyTextFallback(url);
  return { method: 'clipboard', url };
}
