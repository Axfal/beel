import { chromium } from '@playwright/test';
const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const assert = (value, message) => { if (!value) throw new Error(message); };
try {
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 }, reducedMotion: 'reduce' });
  let mode = 'success';
  const submissions = [];
  await page.route('https://formsubmit.co/ajax/**', async route => {
    submissions.push({ url: route.request().url(), data: route.request().postDataJSON() });
    if (mode === 'network') return route.abort('failed');
    await new Promise(resolve => setTimeout(resolve, 250));
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(
      mode === 'success' ? { success: 'true', message: 'Submitted' } :
      mode === 'activation' ? { success: 'false', message: 'This form needs Activation.' } :
      { success: 'false', message: 'Unable to submit form' }
    ) });
  });
  await page.goto('http://127.0.0.1:5173/contact', { waitUntil: 'domcontentloaded' });
  await page.getByRole('button', { name: 'Send Message', exact: true }).click();
  assert(submissions.length === 0, 'Invalid form made a network request');
  assert(await page.locator('.field-error').count() === 5, 'Validation errors missing');
  const fill = async () => {
    await page.locator('#name').fill('Contact integration test');
    await page.locator('#email').fill('test@example.com');
    await page.locator('#service').selectOption('Web Development');
    await page.getByLabel('Not sure yet', { exact: true }).check();
    await page.locator('#description').fill('A local mocked inquiry that must never leave this browser test.');
  };
  await fill();
  await page.getByRole('button', { name: 'Send Message', exact: true }).click();
  await page.getByRole('button', { name: 'Sending…' }).waitFor();
  await page.getByText('Your inquiry has been submitted.', { exact: true }).waitFor();
  assert(submissions.length === 1, 'Expected exactly one request');
  const sent = submissions[0];
  assert(sent.url === 'https://formsubmit.co/ajax/anfal.dev.12@gmail.com', 'Wrong recipient');
  assert(sent.data.name === 'Contact integration test' && sent.data.email === 'test@example.com' && sent.data.service === 'Web Development' && sent.data.budget === 'Not sure yet' && sent.data.message.includes('must never leave') && sent.data._replyto === 'test@example.com', 'Inquiry fields missing');
  assert(await page.locator('#name').inputValue() === '', 'Successful form was not cleared');
  for (mode of ['failure', 'activation', 'network']) {
    await fill();
    await page.getByRole('button', { name: 'Send Message', exact: true }).click();
    await page.locator(mode === 'activation' ? '.form-feedback:not(.error)' : '.form-feedback.error').waitFor();
    assert(await page.locator('#name').inputValue() === 'Contact integration test', 'Failed submission lost the brief');
    assert(await page.locator('.form-success').count() === 0, 'False success shown');
  }
  assert(await page.locator('.contact-info a[href="mailto:anfal.dev.12@gmail.com"]').count() === 1, 'Email link missing');
  assert(await page.locator('.contact-info a[href="tel:+923107855785"]').count() === 1, 'Phone link incorrect');
  assert(await page.locator('.contact-info a[href="https://wa.me/923107855785"]').count() === 1, 'WhatsApp link incorrect');
  assert(await page.getByTitle('Map of Lahore, Pakistan').getAttribute('src') === 'https://www.google.com/maps?q=Lahore%2C%20Pakistan&output=embed', 'Map missing');
  for (const width of [320, 375, 768, 1024]) {
    await page.setViewportSize({ width, height: 812 });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Horizontal overflow at ' + width);
  }
  console.log('PASS: all inquiry fields, one request per submit, validation, success, string-false rejection, activation state, network failure, preserved brief, contact links, map configuration, responsive layouts. All email requests intercepted; no test email sent.');
} finally { await browser.close(); }
