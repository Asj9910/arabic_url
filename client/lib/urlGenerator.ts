// Import enhanced Arabic encoding system
import { generateUniqueArabicSlug, validateCustomArabicSlug, isValidArabicSlug } from './arabicEncoder';
import { performSecurityCheck, checkRateLimit, SecurityConfig } from './advancedSecurity';

// Legacy support - keeping for compatibility
const ARABIC_LETTERS = [
  "ا", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر",
  "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف",
  "ق", "ك", "ل", "م", "ن", "ه", "و", "ي",
];

const ARABIC_NUMERALS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

/**
 * Enhanced Arabic slug generation using mathematical encoding
 * Based on the PHP implementation with 28-letter Arabic alphabet
 * Generates unique, collision-resistant slugs
 */
export function generateSecureSlug(id?: number): string {
  // Use provided ID or generate random one for demo
  const linkId = id ?? Math.floor(Math.random() * 10000) + 1;
  return generateUniqueArabicSlug(linkId);
}

// Legacy functions for backward compatibility
function getRandomLetter(): string {
  return ARABIC_LETTERS[Math.floor(Math.random() * ARABIC_LETTERS.length)];
}

function getRandomNumber(): string {
  return ARABIC_NUMERALS[Math.floor(Math.random() * ARABIC_NUMERALS.length)];
}

/**
 * Enhanced custom slug validation using the new Arabic encoding system
 */
export function validateCustomSlug(slug: string): {
  valid: boolean;
  error?: string;
  suggestions?: string[];
} {
  return validateCustomArabicSlug(slug);
}

/**
 * Enhanced URL security check using the advanced security system
 * Integrates with WebRisk API, reCAPTCHA, and comprehensive threat detection
 */
export async function checkUrlSecurity(
  url: string,
  recaptchaToken?: string,
  config?: Partial<SecurityConfig>
): Promise<{ safe: boolean; reason?: string; scanResults?: any; confidence?: number }> {
  try {
    // Use the enhanced security system
    const securityResult = await performSecurityCheck(url, recaptchaToken, config);

    return {
      safe: securityResult.safe,
      reason: securityResult.reason,
      scanResults: securityResult.scanResults,
      confidence: securityResult.confidence
    };

  } catch (error) {
    return {
      safe: false,
      reason: "حدث خطأ أثناء فحص الرابط",
      confidence: 0.1
    };
  }
}

/**
 * Get detailed security report for display
 */
export function getSecurityReport(scanResults?: any): string[] {
  if (!scanResults) return [];

  const report: string[] = [];

  if (scanResults.urlValidation) {
    report.push("✅ صحة الرابط: صالح");
  } else {
    report.push("❌ صحة الرابط: غير صالح");
  }

  if (scanResults.malwareCheck) {
    report.push("✅ فحص البرمجيات الخبيثة: نظيف");
  } else {
    report.push("❌ فحص البرمجيات الخبيثة: تم اكتشاف تهديد");
  }

  if (scanResults.phishingCheck) {
    report.push("✅ فحص التصيد الاحتيالي: آمن");
  } else {
    report.push("❌ فحص التصيد الاحتيالي: مشبوه");
  }

  if (scanResults.webRiskCheck) {
    report.push("✅ Google WebRisk: آمن");
  } else {
    report.push("❌ Google WebRisk: خطر محتمل");
  }

  if (scanResults.blacklistCheck) {
    report.push("✅ فحص القائمة السوداء: نظيف");
  } else {
    report.push("❌ فحص ا��قائمة السوداء: محظور");
  }

  if (scanResults.recaptchaCheck) {
    report.push("✅ التحقق البشري: مُؤكد");
  } else {
    report.push("❌ التحقق البشري: فاشل");
  }

  return report;
}

/**
 * Enhanced URL shortening process with comprehensive security and Arabic encoding
 */
export async function shortenUrl(
  originalUrl: string,
  customSlug?: string,
  recaptchaToken?: string,
  userIP?: string
): Promise<{
  success: boolean;
  shortCode?: string;
  error?: string;
  securityScanResults?: any;
  confidence?: number;
  suggestions?: string[];
}> {
  try {
    // Step 1: Rate limiting check (if IP provided)
    if (userIP) {
      // In production, get actual count from database
      const todayCount = Math.floor(Math.random() * 50); // Simulate current usage
      const rateLimitResult = checkRateLimit(userIP, todayCount);

      if (!rateLimitResult.allowed) {
        return {
          success: false,
          error: rateLimitResult.reason
        };
      }
    }

    // Step 2: Comprehensive security check
    const securityCheck = await checkUrlSecurity(originalUrl, recaptchaToken, {
      enableWebRisk: true,
      enableRecaptcha: !!recaptchaToken,
      recaptchaMinScore: 0.5
    });

    if (!securityCheck.safe) {
      return {
        success: false,
        error: securityCheck.reason || 'الرابط غير آمن',
        securityScanResults: securityCheck.scanResults,
        confidence: securityCheck.confidence
      };
    }

    // Step 3: Handle custom slug or generate new one
    let shortCode: string;

    if (customSlug) {
      const validation = validateCustomSlug(customSlug);
      if (!validation.valid) {
        return {
          success: false,
          error: validation.error,
          suggestions: validation.suggestions
        };
      }
      shortCode = customSlug;
    } else {
      // Generate using enhanced Arabic encoding
      const simulatedId = Math.floor(Math.random() * 10000) + 1;
      shortCode = generateSecureSlug(simulatedId);
    }

    // Step 4: In production, save to database here with enhanced tracking
    // - Store IP address (hashed for privacy)
    // - Store security scan results
    // - Store creation timestamp
    // - Store click tracking data

    return {
      success: true,
      shortCode,
      securityScanResults: securityCheck.scanResults,
      confidence: securityCheck.confidence
    };

  } catch (error) {
    return {
      success: false,
      error: 'حدث خطأ غير متوقع أثناء معالجة الرابط'
    };
  }
}
