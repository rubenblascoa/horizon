export async function hashApiKey(key: string): Promise<string> {
  const encoder = new TextEncoder();
  const data = encoder.encode(key);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export function generateApiKey(): string {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let base58 = '';
  let value = BigInt(0);
  for (let i = 0; i < array.length; i++) {
    value = (value << 8n) + BigInt(array[i]);
  }
  
  while (value > 0n) {
    const rem = Number(value % 58n);
    value = value / 58n;
    base58 = chars[rem] + base58;
  }
  
  return `hzn_${base58}`;
}

export async function encryptField(value: string, base64Key: string): Promise<string> {
  const keyBuffer = Buffer.from(base64Key, 'base64');
  const key = await crypto.subtle.importKey(
    'raw',
    keyBuffer,
    'AES-GCM',
    false,
    ['encrypt']
  );

  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encoder = new TextEncoder();
  const data = encoder.encode(value);

  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    data
  );

  const ivHex = Buffer.from(iv).toString('hex');
  const cipherHex = Buffer.from(ciphertext).toString('hex');
  return `${ivHex}:${cipherHex}`;
}

export async function decryptField(encrypted: string, base64Key: string): Promise<string> {
  const [ivHex, cipherHex] = encrypted.split(':');
  if (!ivHex || !cipherHex) throw new Error('Invalid encrypted format');

  const keyBuffer = Buffer.from(base64Key, 'base64');
  const key = await crypto.subtle.importKey(
    'raw',
    keyBuffer,
    'AES-GCM',
    false,
    ['decrypt']
  );

  const iv = Buffer.from(ivHex, 'hex');
  const ciphertext = Buffer.from(cipherHex, 'hex');

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    key,
    ciphertext
  );

  const decoder = new TextDecoder();
  return decoder.decode(decrypted);
}

export function generateSecureToken(bytes: number = 32): string {
  const array = new Uint8Array(bytes);
  crypto.getRandomValues(array);
  return Buffer.from(array).toString('hex');
}
