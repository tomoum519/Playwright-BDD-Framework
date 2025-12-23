export interface Environment {
    name: string;
    baseUrl: string;
    timeout: number;
}

export const environments: Record<string, Environment> = {
    dev: {
        name: 'Development',
        baseUrl: 'https://www.saucedemo.com', // Replace with your dev URL
        timeout: 60000,
    },
    staging: {
        name: 'Staging',
        baseUrl: 'https://www.saucedemo.com', // Replace with your staging URL
        timeout: 45000,
    },
    prod: {
        name: 'Production',
        baseUrl: 'https://www.saucedemo.com',
        timeout: 30000,
    },
};

// Get current environment from ENV variable, default to 'prod'
export function getEnvironment(): Environment {
    const envName = process.env.TEST_ENV || 'prod';
    const env = environments[envName];

    if (!env) {
        throw new Error(
            `Unknown environment: ${envName}. Available: ${Object.keys(environments).join(', ')}`
        );
    }

    return env;
}

// Export current environment settings
export const currentEnv = getEnvironment();
