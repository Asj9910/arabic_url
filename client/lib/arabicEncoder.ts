// Enhanced Arabic URL encoding system based on PHP version
// 28-letter Arabic alphabet as defined in the original PHP code
const AR_ALPHABET = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي';
const MIN_LEN = 3;
const ID_OFFSET = 1000;

/**
 * Convert integer to Arabic-based encoding (equivalent to PHP baseN_encode_ar)
 * Uses 28-letter Arabic alphabet for unique short codes
 */
export function baseNEncodeArabic(num: number): string {
  const alphabet = AR_ALPHABET.split('');
  const base = alphabet.length; // 28
  
  if (num === 0) return alphabet[0];
  
  let result = '';
  while (num > 0) {
    const remainder = num % base;
    result = alphabet[remainder] + result;
    num = Math.floor(num / base);
  }
  
  // Ensure minimum length
  while (result.length < MIN_LEN) {
    result = alphabet[0] + result;
  }
  
  return result;
}

/**
 * Convert Arabic-encoded string back to integer
 */
export function baseNDecodeArabic(encoded: string): number {
  const alphabet = AR_ALPHABET.split('');
  const base = alphabet.length;
  let result = 0;
  
  for (let i = 0; i < encoded.length; i++) {
    const char = encoded[i];
    const position = alphabet.indexOf(char);
    if (position === -1) {
      throw new Error('Invalid Arabic character in encoded string');
    }
    result = result * base + position;
  }
  
  return result;
}

/**
 * Generate unique Arabic slug from database ID
 */
export function generateArabicSlug(id: number): string {
  return baseNEncodeArabic(id + ID_OFFSET);
}

/**
 * Validate if string contains only valid Arabic letters from our alphabet
 */
export function isValidArabicSlug(slug: string): boolean {
  if (!slug || slug.length < MIN_LEN) return false;
  
  for (const char of slug) {
    if (!AR_ALPHABET.includes(char)) {
      return false;
    }
  }
  
  return true;
}

/**
 * Enhanced Arabic slug generation with collision avoidance
 */
export function generateUniqueArabicSlug(id: number, attempts: number = 0): string {
  const baseSlug = generateArabicSlug(id + attempts);
  
  // In production, you would check database for uniqueness here
  // For now, we simulate the collision avoidance from PHP
  if (attempts > 5) {
    throw new Error('فشل إنشاء المسمّى — حاول مجددًا');
  }
  
  return baseSlug;
}

/**
 * Get alphabet info for frontend display
 */
export function getArabicAlphabetInfo() {
  return {
    alphabet: AR_ALPHABET,
    length: AR_ALPHABET.length,
    minLength: MIN_LEN,
    examples: [
      generateArabicSlug(1),
      generateArabicSlug(100),
      generateArabicSlug(1000),
      generateArabicSlug(10000)
    ]
  };
}

/**
 * Validate custom Arabic slug with detailed error messages
 */
export function validateCustomArabicSlug(slug: string): {
  valid: boolean;
  error?: string;
  suggestions?: string[];
} {
  if (!slug || slug.trim() === '') {
    return { valid: false, error: 'المسمى المخصص مطلوب' };
  }
  
  const trimmed = slug.trim();
  
  if (trimmed.length < MIN_LEN) {
    return { 
      valid: false, 
      error: `المسمى قصير جدًا (الحد الأدنى ${MIN_LEN} أحرف)`,
      suggestions: [
        trimmed + 'ا',
        trimmed + 'ب',
        trimmed + 'ت'
      ]
    };
  }
  
  if (trimmed.length > 20) {
    return { valid: false, error: 'المسمى طويل جدًا (الحد الأقصى 20 حرف)' };
  }
  
  if (!isValidArabicSlug(trimmed)) {
    const invalidChars = [];
    for (const char of trimmed) {
      if (!AR_ALPHABET.includes(char)) {
        invalidChars.push(char);
      }
    }
    
    return { 
      valid: false, 
      error: `يحتوي على أحرف غير مسموحة: ${invalidChars.join(', ')}`,
      suggestions: [
        'استخدم ��قط الأحرف العربية: ' + AR_ALPHABET.substring(0, 10) + '...',
        'مثال صحيح: ' + generateArabicSlug(Math.floor(Math.random() * 1000))
      ]
    };
  }
  
  return { valid: true };
}
