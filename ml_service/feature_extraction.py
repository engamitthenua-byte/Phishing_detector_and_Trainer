import re
from urllib.parse import urlparse
import whois
from datetime import datetime
import tldextract

def extract_features(url):
    features = []
    
    # --- URL-Based Features ---
    # 1. URL Length
    features.append(len(url))
    
    # 2. Number of Subdomains
    parsed = urlparse(url)
    ext = tldextract.extract(url)
    subdomain_count = ext.subdomain.count('.') + 1 if ext.subdomain else 0
    features.append(subdomain_count)
    
    # 3. Presence of Special Characters
    features.append(url.count('@'))
    features.append(url.count('-'))
    features.append(url.count('//'))
    
    # Number of dots in the URL
    features.append(url.count('.'))
    
    # 4. HTTPS (1 if present, 0 if not)
    features.append(1 if parsed.scheme == 'https' else 0)
    
    # 5. Suspicious Keywords (Count)
    suspicious_keywords = ['security', 'login', 'account', 'update', 'banking', 'verify', 'confirm', 'secure', 'paypal']
    keyword_count = sum(1 for word in suspicious_keywords if word in url.lower())
    features.append(keyword_count)
    
    # 6. Has IP Address (1 if yes, 0 if no)
    ip_pattern = re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url)
    features.append(1 if ip_pattern else 0)
    
    # --- Domain-Based Features ---
    # 7. Domain Age in Days (0 if lookup fails to simulate suspicious)
    domain_age_days = 0
    try:
        domain = ext.registered_domain
        if domain:
            w = whois.whois(domain)
            creation_date = w.creation_date
            if isinstance(creation_date, list):
                creation_date = creation_date[0]
            if creation_date:
                domain_age_days = (datetime.now() - creation_date).days
    except Exception as e:
        # If WHOIS fails (e.g. timeout or private), flag it as 0 age (more suspicious)
        pass
    
    features.append(domain_age_days)

    return features

def get_feature_names():
    return [
        "URL Length", 
        "Subdomain Count", 
        "At (@) Symbol", 
        "Hyphen (-) Count", 
        "Double Slash (//) Count", 
        "Number of Dots",
        "HTTPS", 
        "Suspicious Keywords", 
        "Has IP Address",
        "Domain Age (Days)"
    ]
