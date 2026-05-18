# Security policy for Scooter Fleet Platform

## Reporting Security Vulnerabilities

If you discover a security vulnerability, please email security@scooterfleet.co.za instead of using the issue tracker.

Please include:
- Description of vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

We will respond within 24 hours.

## Security Best Practices

### For Users

1. **Use Strong Passwords** - Minimum 12 characters with mix of case, numbers, symbols
2. **Enable 2FA** - When available
3. **Keep Sensitive Data Private** - Don't share tokens or API keys
4. **Update Regularly** - Keep your browser and OS updated
5. **Report Suspicion** - Report any suspicious activity immediately

### For Developers

1. **Environment Variables** - Never commit .env files
2. **API Keys** - Use environment variables, rotate regularly
3. **HTTPS** - Always use HTTPS in production
4. **Database** - Use strong passwords, enable SSL
5. **Dependencies** - Run `npm audit` regularly, update packages
6. **Code Review** - Have code reviewed before merging
7. **Secrets** - Use GitHub Secrets for CI/CD

## Known Security Features

- ✅ JWT tokens (7-day expiry)
- ✅ Bcryptjs password hashing (10 rounds)
- ✅ CORS protection
- ✅ Input validation
- ✅ SQL injection protection (parameterized queries)
- ✅ Rate limiting
- ✅ HTTPS ready
- ✅ Environment variable security

## Security Scanning

We use:
- OWASP ZAP for vulnerability scanning
- npm audit for dependency vulnerabilities
- ESLint security plugins
- GitHub Dependabot for updates

## Compliance

- GDPR compliant data handling
- PCI DSS ready (for payments)
- SOC 2 compatible architecture
- POPIA compliant (South Africa privacy law)

## Security Contacts

- Security Issues: security@scooterfleet.co.za
- General Inquiries: info@scooterfleet.co.za
- Urgent: +27 123 456 789

## Responsible Disclosure

We appreciate responsible disclosure of security vulnerabilities. Please allow us 90 days to patch vulnerabilities before public disclosure.

## Updates

Check this document regularly for security updates and patches.

Last Updated: 2024-01-15
