import { createBdd } from 'playwright-bdd';

const { After } = createBdd();

// ============================================
// After Each Scenario - Screenshot on Failure
// ============================================

After(async ({ page, $testInfo }) => {
    // Take screenshot only when test fails
    if ($testInfo.status === 'failed') {
        // Create safe filename from test title
        const fileName = $testInfo.title
            .replace(/[^a-zA-Z0-9]/g, '_') // Replace special chars with underscore
            .substring(0, 100); // Limit filename length

        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const screenshotPath = `screenshots/${fileName}_${timestamp}.png`;

        await page.screenshot({
            path: screenshotPath,
            fullPage: true,
        });

        console.log(`📸 Screenshot saved: ${screenshotPath}`);
    }
});

// ============================================
// Optional Hooks (uncomment if needed)
// ============================================

// Before each scenario
// Before(async ({ page }) => {
//     console.log('🚀 Starting test...');
// });

// Before all scenarios (runs once)
// BeforeAll(async () => {
//     console.log('🏁 Test suite starting...');
// });

// After all scenarios (runs once)
// AfterAll(async () => {
//     console.log('🏁 Test suite completed.');
// });
