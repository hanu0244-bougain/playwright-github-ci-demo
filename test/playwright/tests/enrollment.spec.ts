import { expect, test } from '../fixtures';
import { attendee, workshops } from '../test-data/workshops';

test('confirms enrollment for the chosen workshop', async ({ enrollmentPage }) => {
  await enrollmentPage.enterName(attendee);
  await enrollmentPage.chooseWorkshop(workshops.foundations);
  await enrollmentPage.reviewEnrollment();
  await enrollmentPage.confirmEnrollment();

  await expect(enrollmentPage.confirmation).toBeVisible();
  await expect(enrollmentPage.confirmation).toContainText(
    `${attendee} is enrolled in ${workshops.foundations}.`,
  );
});

test('shows a required-name error and keeps the form open', async ({ enrollmentPage }) => {
  await enrollmentPage.reviewEnrollment();

  await expect(enrollmentPage.validationMessage).toHaveText('Enter your full name.');
  await expect(enrollmentPage.fullName).toBeFocused();
  await expect(enrollmentPage.review).toBeHidden();
});

test('confirms the revised workshop after editing the selection', async ({ enrollmentPage }) => {
  await enrollmentPage.enterName(attendee);
  await enrollmentPage.chooseWorkshop(workshops.foundations);
  await enrollmentPage.reviewEnrollment();
  await expect(enrollmentPage.review).toContainText(workshops.foundations);

  await enrollmentPage.editSelection();
  await expect(enrollmentPage.fullName).toHaveValue(attendee);
  await enrollmentPage.chooseWorkshop(workshops.traces);
  await enrollmentPage.reviewEnrollment();
  await expect(enrollmentPage.review).toContainText(workshops.traces);
  await enrollmentPage.confirmEnrollment();

  await expect(enrollmentPage.confirmation).toContainText(
    `${attendee} is enrolled in ${workshops.traces}.`,
  );
});
