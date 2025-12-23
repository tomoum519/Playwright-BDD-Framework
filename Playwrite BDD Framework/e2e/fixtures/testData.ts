// ============================================
// User Credentials
// ============================================

export interface UserCredentials {
    username: string;
    password: string;
}

export const users: Record<string, UserCredentials> = {
    standard: {
        username: 'standard_user',
        password: 'secret_sauce',
    },
    locked: {
        username: 'locked_out_user',
        password: 'secret_sauce',
    },
    problem: {
        username: 'problem_user',
        password: 'secret_sauce',
    },
    performance: {
        username: 'performance_glitch_user',
        password: 'secret_sauce',
    },
    error: {
        username: 'error_user',
        password: 'secret_sauce',
    },
    visual: {
        username: 'visual_user',
        password: 'secret_sauce',
    },
    invalid: {
        username: 'invalid_user',
        password: 'secret_sauce',
    },
};

// Default password for all valid users
export const defaultPassword = 'secret_sauce';

// ============================================
// Error Messages
// ============================================

export const errorMessages = {
    lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
    invalidCredentials: 'Epic sadface: Username and password do not match any user in this service',
    usernameRequired: 'Epic sadface: Username is required',
    passwordRequired: 'Epic sadface: Password is required',
};

// ============================================
// Page Titles
// ============================================

export const pageTitles = {
    inventory: 'Products',
    cart: 'Your Cart',
    checkout: 'Checkout: Your Information',
};

// ============================================
// Helper Functions
// ============================================

/**
 * Get user credentials by type
 * @param userType - Type of user (standard, locked, problem, etc.)
 * @returns UserCredentials object
 */
export function getUser(userType: keyof typeof users): UserCredentials {
    const user = users[userType];
    if (!user) {
        throw new Error(
            `Unknown user type: ${userType}. Available: ${Object.keys(users).join(', ')}`
        );
    }
    return user;
}

/**
 * Get all valid users (excludes locked and invalid users)
 * @returns Array of valid user credentials
 */
export function getValidUsers(): UserCredentials[] {
    return [users.standard, users.problem, users.performance, users.error, users.visual];
}

// ============================================
// Faker Helpers - Re-exported for convenience
// ============================================
// Usage: import { generateFakeUser, generateEmail } from '../fixtures/testData';

export {
    generateFakeUser,
    generateEmail,
    generatePassword,
    generateFirstName,
    generateLastName,
    generateFullName,
    generatePhone,
    generateStreetAddress,
    generateCity,
    generateState,
    generateZipCode,
    generateRandomString,
    generateRandomNumber,
    faker,
} from '../utils/fakerHelper';
