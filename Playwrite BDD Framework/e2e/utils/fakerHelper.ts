import { faker } from '@faker-js/faker';

// ============================================
// Person Data
// ============================================

export function generateFirstName(): string {
    return faker.person.firstName();
}

export function generateLastName(): string {
    return faker.person.lastName();
}

export function generateFullName(): string {
    return faker.person.fullName();
}

// ============================================
// Internet / Account Data
// ============================================

export function generateEmail(): string {
    return faker.internet.email();
}

export function generateUsername(): string {
    return faker.internet.username();
}

export function generatePassword(length: number = 12): string {
    return faker.internet.password({ length });
}

// ============================================
// Contact Data
// ============================================

export function generatePhone(): string {
    return faker.phone.number();
}

export function generateStreetAddress(): string {
    return faker.location.streetAddress();
}

export function generateCity(): string {
    return faker.location.city();
}

export function generateState(): string {
    return faker.location.state();
}

export function generateZipCode(): string {
    return faker.location.zipCode();
}

export function generateCountry(): string {
    return faker.location.country();
}

// ============================================
// Date Helpers
// ============================================

export function generateFutureDate(days: number = 30): Date {
    return faker.date.future({ years: days / 365 });
}

export function generatePastDate(days: number = 30): Date {
    return faker.date.past({ years: days / 365 });
}

export function generateDateBetween(from: Date, to: Date): Date {
    return faker.date.between({ from, to });
}

// ============================================
// Random Data
// ============================================

export function generateRandomString(length: number = 10): string {
    return faker.string.alphanumeric(length);
}

export function generateRandomNumber(min: number = 1, max: number = 100): number {
    return faker.number.int({ min, max });
}

export function generateUUID(): string {
    return faker.string.uuid();
}

// ============================================
// Text / Content
// ============================================

export function generateWord(): string {
    return faker.lorem.word();
}

export function generateSentence(): string {
    return faker.lorem.sentence();
}

export function generateParagraph(): string {
    return faker.lorem.paragraph();
}

// ============================================
// Commerce / Product Data
// ============================================

export function generateProductName(): string {
    return faker.commerce.productName();
}

export function generatePrice(min: number = 1, max: number = 1000): string {
    return faker.commerce.price({ min, max });
}

// ============================================
// Pre-built User Object
// ============================================

export interface FakeUser {
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    username: string;
    password: string;
    phone: string;
    address: {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    };
}

export function generateFakeUser(): FakeUser {
    const firstName = generateFirstName();
    const lastName = generateLastName();

    return {
        firstName,
        lastName,
        fullName: `${firstName} ${lastName}`,
        email: faker.internet.email({ firstName, lastName }),
        username: faker.internet.username({ firstName, lastName }),
        password: generatePassword(),
        phone: generatePhone(),
        address: {
            street: generateStreetAddress(),
            city: generateCity(),
            state: generateState(),
            zipCode: generateZipCode(),
            country: generateCountry(),
        },
    };
}

// ============================================
// Re-export faker for advanced usage
// ============================================

export { faker };
