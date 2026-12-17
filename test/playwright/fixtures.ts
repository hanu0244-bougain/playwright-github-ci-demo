import { test as base } from '@playwright/test';
import { EnrollmentPage } from './pageobjects/EnrollmentPage';

export const test = base.extend<{ enrollmentPage: EnrollmentPage }>({
  enrollmentPage: async ({ page }, use) => {
    const enrollmentPage = new EnrollmentPage(page);
    await enrollmentPage.open();
    await use(enrollmentPage);
  },
});

export { expect } from '@playwright/test';
