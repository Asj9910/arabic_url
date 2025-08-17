-- Enhanced Arabic URL Shortener Database Schema
-- Based on the PHP implementation with additional tracking features

-- Links table with enhanced tracking
CREATE TABLE IF NOT EXISTS links (
    id INT PRIMARY KEY AUTO_INCREMENT,
    slug VARCHAR(20) NOT NULL UNIQUE,
    long_url TEXT NOT NULL,
    creator_ip VARBINARY(16), -- IPv4/IPv6 compatible
    clicks INT DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Enhanced security tracking
    security_score DECIMAL(3,2) DEFAULT 0.95,
    threat_types JSON NULL,
    last_security_check TIMESTAMP NULL,
    
    -- Analytics
    last_clicked_at TIMESTAMP NULL,
    unique_visitors INT DEFAULT 0,
    
    -- Custom fields
    custom_domain VARCHAR(100) NULL,
    expires_at TIMESTAMP NULL,
    
    INDEX idx_slug (slug),
    INDEX idx_creator_ip (creator_ip),
    INDEX idx_created_at (created_at),
    INDEX idx_is_active (is_active)
);

-- Click tracking table for detailed analytics
CREATE TABLE IF NOT EXISTS click_analytics (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    link_id INT NOT NULL,
    clicked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    visitor_ip VARBINARY(16),
    user_agent TEXT,
    referer TEXT,
    country VARCHAR(2),
    city VARCHAR(100),
    device_type ENUM('mobile', 'desktop', 'tablet', 'bot') DEFAULT 'desktop',
    
    FOREIGN KEY (link_id) REFERENCES links(id) ON DELETE CASCADE,
    INDEX idx_link_id (link_id),
    INDEX idx_clicked_at (clicked_at),
    INDEX idx_country (country)
);

-- Admin users table
CREATE TABLE IF NOT EXISTS admin_users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) NOT NULL UNIQUE,
    pass_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    is_active BOOLEAN DEFAULT 1,
    
    INDEX idx_username (username)
);

-- Login attempts tracking for security
CREATE TABLE IF NOT EXISTS login_attempts (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50),
    ip VARBINARY(16),
    success BOOLEAN DEFAULT 0,
    attempted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    user_agent TEXT,
    
    INDEX idx_ip_time (ip, attempted_at),
    INDEX idx_username (username)
);

-- Rate limiting table
CREATE TABLE IF NOT EXISTS rate_limits (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    ip VARBINARY(16) NOT NULL,
    action_type ENUM('create_link', 'api_call', 'login') DEFAULT 'create_link',
    action_count INT DEFAULT 1,
    window_start TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_action TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE KEY unique_ip_action_window (ip, action_type, window_start),
    INDEX idx_ip_action (ip, action_type),
    INDEX idx_window_start (window_start)
);

-- Security scan results table
CREATE TABLE IF NOT EXISTS security_scans (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    url_hash VARCHAR(64) NOT NULL, -- SHA-256 hash of URL for privacy
    scan_results JSON,
    confidence_score DECIMAL(3,2),
    threat_detected BOOLEAN DEFAULT 0,
    threat_types JSON NULL,
    scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    scan_provider VARCHAR(50) DEFAULT 'internal',
    
    INDEX idx_url_hash (url_hash),
    INDEX idx_scanned_at (scanned_at),
    INDEX idx_threat_detected (threat_detected)
);

-- Affiliate links table for monetization
CREATE TABLE IF NOT EXISTS affiliate_links (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    affiliate_url TEXT NOT NULL,
    image_url TEXT NULL,
    commission_rate VARCHAR(10),
    is_active BOOLEAN DEFAULT 1,
    display_weight INT DEFAULT 1, -- For rotation algorithm
    clicks INT DEFAULT 0,
    conversions INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_is_active (is_active),
    INDEX idx_display_weight (display_weight)
);

-- Advertisement units table
CREATE TABLE IF NOT EXISTS ad_units (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    ad_type ENUM('banner', 'display', 'interstitial') DEFAULT 'banner',
    placement ENUM('homepage', 'redirect', 'dashboard') DEFAULT 'homepage',
    content_html TEXT,
    target_users ENUM('free', 'premium', 'all') DEFAULT 'free',
    is_active BOOLEAN DEFAULT 1,
    impressions INT DEFAULT 0,
    clicks INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_placement_active (placement, is_active),
    INDEX idx_target_users (target_users)
);

-- User sessions table (for premium features)
CREATE TABLE IF NOT EXISTS user_sessions (
    id VARCHAR(128) PRIMARY KEY,
    user_data JSON,
    subscription_type ENUM('free', 'premium') DEFAULT 'free',
    expires_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    INDEX idx_expires_at (expires_at),
    INDEX idx_subscription_type (subscription_type)
);

-- QR code generation tracking
CREATE TABLE IF NOT EXISTS qr_generations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    link_id INT NOT NULL,
    generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    generator_ip VARBINARY(16),
    qr_format ENUM('png', 'svg', 'pdf') DEFAULT 'png',
    size_pixels INT DEFAULT 256,
    
    FOREIGN KEY (link_id) REFERENCES links(id) ON DELETE CASCADE,
    INDEX idx_link_id (link_id),
    INDEX idx_generated_at (generated_at)
);

-- System configuration table
CREATE TABLE IF NOT EXISTS system_config (
    config_key VARCHAR(100) PRIMARY KEY,
    config_value TEXT,
    config_type ENUM('string', 'number', 'boolean', 'json') DEFAULT 'string',
    description TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert default configuration values
INSERT IGNORE INTO system_config (config_key, config_value, config_type, description) VALUES
('rate_limit_per_day', '200', 'number', 'Maximum links per IP per day'),
('recaptcha_enabled', 'false', 'boolean', 'Enable reCAPTCHA verification'),
('webrisk_enabled', 'false', 'boolean', 'Enable Google WebRisk API'),
('security_scan_timeout', '5000', 'number', 'Security scan timeout in milliseconds'),
('min_slug_length', '3', 'number', 'Minimum custom slug length'),
('max_slug_length', '20', 'number', 'Maximum custom slug length'),
('base_url', 'https://رابط.موقع', 'string', 'Base URL for short links'),
('interstitial_enabled', 'true', 'boolean', 'Show interstitial page for free users'),
('analytics_retention_days', '365', 'number', 'Days to keep click analytics');

-- Create indexes for performance
CREATE INDEX idx_links_performance ON links(is_active, created_at);
CREATE INDEX idx_analytics_performance ON click_analytics(link_id, clicked_at);
CREATE INDEX idx_security_performance ON security_scans(url_hash, scanned_at);

-- Views for common queries
CREATE OR REPLACE VIEW link_stats AS
SELECT 
    l.id,
    l.slug,
    l.long_url,
    l.clicks,
    l.unique_visitors,
    l.created_at,
    l.security_score,
    COUNT(DISTINCT ca.visitor_ip) as actual_unique_visitors,
    COUNT(ca.id) as total_clicks,
    MAX(ca.clicked_at) as last_click
FROM links l
LEFT JOIN click_analytics ca ON l.id = ca.link_id
WHERE l.is_active = 1
GROUP BY l.id;

-- Function to clean old data
DELIMITER //
CREATE PROCEDURE CleanOldData()
BEGIN
    DECLARE retention_days INT DEFAULT 365;
    
    -- Get retention setting
    SELECT CAST(config_value AS UNSIGNED) INTO retention_days 
    FROM system_config 
    WHERE config_key = 'analytics_retention_days';
    
    -- Clean old click analytics
    DELETE FROM click_analytics 
    WHERE clicked_at < DATE_SUB(NOW(), INTERVAL retention_days DAY);
    
    -- Clean old login attempts (keep only 30 days)
    DELETE FROM login_attempts 
    WHERE attempted_at < DATE_SUB(NOW(), INTERVAL 30 DAY);
    
    -- Clean old security scans (keep only 90 days)
    DELETE FROM security_scans 
    WHERE scanned_at < DATE_SUB(NOW(), INTERVAL 90 DAY);
    
    -- Clean expired rate limits (older than 24 hours)
    DELETE FROM rate_limits 
    WHERE window_start < DATE_SUB(NOW(), INTERVAL 24 HOUR);
    
END //
DELIMITER ;

-- Event scheduler for automatic cleanup (run daily at 2 AM)
CREATE EVENT IF NOT EXISTS daily_cleanup
ON SCHEDULE EVERY 1 DAY
STARTS '2024-01-01 02:00:00'
DO
CALL CleanOldData();
