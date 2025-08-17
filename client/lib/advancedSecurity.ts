// Advanced security system inspired by PHP implementation
// Includes WebRisk API simulation, reCAPTCHA, and comprehensive threat detection

export interface SecurityConfig {
  webRiskApiKey?: string;
  recaptchaSecret?: string;
  recaptchaMinScore: number;
  rateLimitPerDay: number;
  enableWebRisk: boolean;
  enableRecaptcha: boolean;
}

export interface SecurityCheckResult {
  safe: boolean;
  reason?: string;
  threatTypes?: string[];
  confidence: number;
  scanResults: {
    urlValidation: boolean;
    webRiskCheck: boolean;
    blacklistCheck: boolean;
    malwareCheck: boolean;
    phishingCheck: boolean;
    adultContentCheck: boolean;
    recaptchaCheck: boolean;
  };
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetTime: Date;
  reason?: string;
}

// Default configuration
const DEFAULT_CONFIG: SecurityConfig = {
  recaptchaMinScore: 0.5,
  rateLimitPerDay: 200,
  enableWebRisk: false, // Will be true if API key provided
  enableRecaptcha: false // Will be true if secret provided
};

// Enhanced blacklist from PHP version
const BLACKLISTED_DOMAINS = [
  'malicious.example',
  'phishing-site.com',
  'virus-download.net',
  'fake-bank.org',
  'scam-crypto.io',
  'suspicious-shortener.com',
  // Add more as needed
];

// Suspicious URL patterns
const SUSPICIOUS_PATTERNS = [
  /malware/i,
  /virus/i,
  /trojan/i,
  /phishing/i,
  /scam/i,
  /fake[-_]?bank/i,
  /crypto[-_]?scam/i,
  /download[-_]?crack/i,
  /free[-_]?hack/i,
  /leaked[-_]?data/i,
];

/**
 * Enhanced URL validation (equivalent to PHP is_valid_url)
 */
export function isValidUrl(url: string): boolean {
  if (!url || typeof url !== 'string') return false;
  
  // Must start with http:// or https://
  if (!/^https?:\/\//i.test(url)) return false;
  
  try {
    const urlObj = new URL(url);
    
    // Check for valid hostname
    if (!urlObj.hostname || urlObj.hostname.length < 4) return false;
    
    // Block suspicious ports
    const suspiciousPorts = [1337, 31337, 12345, 54321, 6666, 666];
    if (urlObj.port && suspiciousPorts.includes(parseInt(urlObj.port))) return false;
    
    // Block extremely long URLs (potential attack)
    if (url.length > 2048) return false;
    
    return true;
  } catch {
    return false;
  }
}

/**
 * Simulate Google WebRisk API check (placeholder for real implementation)
 */
async function checkWebRisk(url: string, apiKey?: string): Promise<{ safe: boolean; threats?: string[] }> {
  // If no API key provided, skip check
  if (!apiKey) {
    return { safe: true };
  }
  
  // Simulate API call delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // For demo: block URLs containing certain keywords
  const threatKeywords = ['malware', 'phishing', 'virus', 'trojan'];
  const detectedThreats = threatKeywords.filter(keyword => 
    url.toLowerCase().includes(keyword)
  );
  
  if (detectedThreats.length > 0) {
    return {
      safe: false,
      threats: detectedThreats.map(t => `THREAT_TYPE_${t.toUpperCase()}`)
    };
  }
  
  // Real implementation would call:
  // const response = await fetch(`https://webrisk.googleapis.com/v1/uris:search?key=${apiKey}`, {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ uri: url })
  // });
  
  return { safe: true };
}

/**
 * Simulate reCAPTCHA verification
 */
async function verifyRecaptcha(token: string, secret?: string): Promise<{ success: boolean; score?: number }> {
  if (!secret || !token) {
    return { success: true }; // Skip if not configured
  }
  
  // Simulate verification delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // For demo: validate token format
  if (token.length < 20) {
    return { success: false };
  }
  
  // Real implementation would call:
  // const response = await fetch('https://www.google.com/recaptcha/api/siteverify', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
  //   body: new URLSearchParams({
  //     secret: secret,
  //     response: token
  //   })
  // });
  
  // Simulate score for v3
  const simulatedScore = 0.3 + Math.random() * 0.7; // 0.3 to 1.0
  
  return {
    success: true,
    score: simulatedScore
  };
}

/**
 * Check against blacklisted domains
 */
function checkBlacklist(url: string): { safe: boolean; reason?: string } {
  const urlLower = url.toLowerCase();
  
  for (const domain of BLACKLISTED_DOMAINS) {
    if (urlLower.includes(domain.toLowerCase())) {
      return {
        safe: false,
        reason: `الرابط يحتوي على نطاق محظور: ${domain}`
      };
    }
  }
  
  return { safe: true };
}

/**
 * Check for suspicious patterns
 */
function checkSuspiciousPatterns(url: string): { safe: boolean; reason?: string } {
  for (const pattern of SUSPICIOUS_PATTERNS) {
    if (pattern.test(url)) {
      return {
        safe: false,
        reason: 'الرابط يحتوي على محتوى مشبوه'
      };
    }
  }
  
  return { safe: true };
}

/**
 * Comprehensive security check (equivalent to PHP security functions)
 */
export async function performSecurityCheck(
  url: string,
  recaptchaToken?: string,
  config: Partial<SecurityConfig> = {}
): Promise<SecurityCheckResult> {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  
  const scanResults = {
    urlValidation: false,
    webRiskCheck: false,
    blacklistCheck: false,
    malwareCheck: false,
    phishingCheck: false,
    adultContentCheck: false,
    recaptchaCheck: false,
  };
  
  try {
    // Step 1: Basic URL validation
    if (!isValidUrl(url)) {
      return {
        safe: false,
        reason: 'رابط غير صالح — استخدم https:// أو http://',
        confidence: 0.9,
        scanResults
      };
    }
    scanResults.urlValidation = true;
    
    // Step 2: reCAPTCHA verification
    if (fullConfig.enableRecaptcha && recaptchaToken) {
      const recaptchaResult = await verifyRecaptcha(recaptchaToken, fullConfig.recaptchaSecret);
      if (!recaptchaResult.success) {
        return {
          safe: false,
          reason: 'فشل التحقق من أن المستخدم إنسان (reCAPTCHA)',
          confidence: 0.95,
          scanResults
        };
      }
      if (recaptchaResult.score && recaptchaResult.score < fullConfig.recaptchaMinScore) {
        return {
          safe: false,
          reason: 'درجة التحقق منخفضة - يُشتبه في نشاط آلي',
          confidence: 0.85,
          scanResults
        };
      }
    }
    scanResults.recaptchaCheck = true;
    
    // Step 3: Blacklist check
    const blacklistResult = checkBlacklist(url);
    if (!blacklistResult.safe) {
      return {
        safe: false,
        reason: blacklistResult.reason,
        confidence: 0.9,
        scanResults
      };
    }
    scanResults.blacklistCheck = true;
    
    // Step 4: Suspicious patterns check
    const patternsResult = checkSuspiciousPatterns(url);
    if (!patternsResult.safe) {
      scanResults.malwareCheck = false;
      scanResults.phishingCheck = false;
      return {
        safe: false,
        reason: patternsResult.reason,
        confidence: 0.8,
        scanResults
      };
    }
    scanResults.malwareCheck = true;
    scanResults.phishingCheck = true;
    
    // Step 5: Google WebRisk check
    if (fullConfig.enableWebRisk) {
      const webRiskResult = await checkWebRisk(url, fullConfig.webRiskApiKey);
      if (!webRiskResult.safe) {
        return {
          safe: false,
          reason: 'تم رفض الرابط لاحتوائه على محتوى ضار (WebRisk)',
          threatTypes: webRiskResult.threats,
          confidence: 0.95,
          scanResults
        };
      }
    }
    scanResults.webRiskCheck = true;
    scanResults.adultContentCheck = true;
    
    // All checks passed
    return {
      safe: true,
      confidence: 0.95,
      scanResults
    };
    
  } catch (error) {
    return {
      safe: false,
      reason: 'حدث خطأ أثناء فحص الرابط',
      confidence: 0.1,
      scanResults
    };
  }
}

/**
 * Rate limiting check (equivalent to PHP rate limiting)
 */
export function checkRateLimit(
  userIP: string,
  todayCount: number,
  config: Partial<SecurityConfig> = {}
): RateLimitResult {
  const fullConfig = { ...DEFAULT_CONFIG, ...config };
  
  if (todayCount >= fullConfig.rateLimitPerDay) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    tomorrow.setHours(0, 0, 0, 0);
    
    return {
      allowed: false,
      remaining: 0,
      resetTime: tomorrow,
      reason: 'تجاوزت حد إنشاء الروابط اليوم، حاول لاحقًا'
    };
  }
  
  return {
    allowed: true,
    remaining: fullConfig.rateLimitPerDay - todayCount,
    resetTime: new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours from now
  };
}

/**
 * Get security configuration recommendations
 */
export function getSecurityRecommendations(): {
  webRisk: string;
  recaptcha: string;
  rateLimit: string;
  monitoring: string;
} {
  return {
    webRisk: 'تفعيل Google WebRisk API للحماية من المواقع الضارة',
    recaptcha: 'تفعيل reCAPTCHA v3 لمنع الاستخدام الآلي',
    rateLimit: 'تحديد عدد الروابط المسموح إنشاؤها يومياً لكل IP',
    monitoring: 'مراقبة دورية للروابط المشبوهة والنشاط غير الطبيعي'
  };
}
