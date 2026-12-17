import type { Locator, Page } from '@playwright/test';

export class EnrollmentPage {
  readonly fullName: Locator;
  readonly review: Locator;
  readonly confirmation: Locator;
  readonly validationMessage: Locator;
  private readonly workshop: Locator;

  constructor(private readonly page: Page) {
    this.fullName = page.getByRole('textbox', { name: 'Full name' });
    this.workshop = page.getByRole('combobox', { name: 'Workshop' });
    this.review = page.getByRole('region', { name: 'Review your enrollment' });
    this.confirmation = page.getByRole('region', { name: 'Enrollment confirmed' });
    this.validationMessage = page.getByRole('alert');
  }

  async open() {
    await this.page.goto('/');
  }

  async enterName(name: string) {
    await this.fullName.fill(name);
  }

  async chooseWorkshop(name: string) {
    await this.workshop.selectOption({ label: name });
  }

  async reviewEnrollment() {
    await this.page.getByRole('button', { name: 'Review enrollment' }).click();
  }

  async editSelection() {
    await this.review.getByRole('button', { name: 'Edit selection' }).click();
  }

  async confirmEnrollment() {
    await this.review.getByRole('button', { name: 'Confirm enrollment' }).click();
  }
}
