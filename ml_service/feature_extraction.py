import re
from urllib.parse import urlparse

def extract_features(url):
    features = []
    
    # 1. URL Length
    features.append(len(url))
    
    # 2. Number of Subdomains
    parsed = urlparse(url)
    hostname = parsed.hostname if parsed.hostname else url
    features.append(hostname.count('.'))
    
    # 3. Presence of Special Characters
    features.append(url.count('@'))
    features.append(url.count('-'))
    features.append(url.count('//'))
    
    # 4. HTTPS (1 if present, 0 if not)
    features.append(1 if parsed.scheme == 'https' else 0)
    
    # 5. Suspicious Keywords (Count)
    suspicious_keywords = ['security', 'login', 'account', 'update', 'banking', 'verify', 'confirm']
    keyword_count = sum(1 for word in suspicious_keywords if word in url.lower())
    features.append(keyword_count)
    
    # 6. Has IP Address (1 if yes, 0 if no)
    # Simple regex for IP address
    ip_pattern = re.search(r'\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}', url)
    features.append(1 if ip_pattern else 0)

    return features

def get_feature_names():
    return [
        "URL Length", 
        "Subdomain Count", 
        "At (@) Symbol", 
        "Hyphen (-) Count", 
        "Double Slash (//) Count", 
        "HTTPS", 
        "Suspicious Keywords", 
        "Has IP Address"
    ]
