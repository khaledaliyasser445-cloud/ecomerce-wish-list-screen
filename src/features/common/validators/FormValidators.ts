const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function isValidEmail(email: string): boolean {
    if (!email || email.length > 254) {
        return false;
    }
    return EMAIL_REGEX.test(email.trim());
}

const EGYPTIAN_PHONE_REGEX = /^01[0125]\d{8}$/;

export function isValidEgyptianPhone(phone: string): boolean {
    return EGYPTIAN_PHONE_REGEX.test(phone.trim());
}
