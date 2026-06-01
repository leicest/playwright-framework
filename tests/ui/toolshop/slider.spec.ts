import { test, expect, Page, Locator } from "@playwright/test";

async function slideToPercentage(
  page: Page,
  sliderLocator: Locator,
  targetPercentage: number // e.g., 0.5 for 50%
) {
  const sliderBoundingBox = await sliderLocator.boundingBox();

  if (sliderBoundingBox === null) {
    throw new Error("Slider element is not visible or has no bounding box.");
  }

  // Calculate the target x coordinate
  // Start from the slider's x position and add the desired percentage of its width
  const targetX = sliderBoundingBox.x + sliderBoundingBox.width * targetPercentage;

  // Use the vertical center of the slider
  const targetY = sliderBoundingBox.y + sliderBoundingBox.height / 2;

  // Perform the mouse actions to drag the slider handle
  await page.mouse.move(sliderBoundingBox.x + 1, targetY); // Move to start point
  await page.mouse.down(); // Press the mouse button
  await page.mouse.move(targetX, targetY); // Drag to the target position
  await page.mouse.up(); // Release the mouse button
}

async function slideToValue(
  page: Page,
  sliderLocator: Locator,
  targetValue: number
) {
  const sliderBoundingBox = await sliderLocator.boundingBox();

  if (sliderBoundingBox === null) {
    throw new Error("Slider element is not visible or has no bounding box.");
  }

    // Use the vertical center of the slider
    const targetY = sliderBoundingBox.y + sliderBoundingBox.height / 2;

  // Perform the mouse actions to drag the slider handle

  let xPos: number = sliderBoundingBox.x;
  for (let x = 0; x <= 100 ; x++) {
    let targetX = sliderBoundingBox.x + sliderBoundingBox.width * x/100;
    // Perform the mouse actions to drag the slider handle
    await page.mouse.move(xPos, targetY); // Move to start point
    await page.mouse.down(); // Press the mouse button
    await page.mouse.move(targetX, targetY); // Drag to the target position
    await page.mouse.up(); // Release the mouse button

    let text = await page.getByRole('heading', { name: 'Word limit :' }).innerText();
    let wordLimit = Number(text?.match(/\d+/)?.[0]);
    xPos = targetX;
    console.log(xPos); // 33
    console.log(wordLimit); // 33
    if (wordLimit >= targetValue) {
      targetX = x;
      break;
    }
  }


}

test("adhoc-slider", async ({ page }) => {
  // Replace with your actual slider's URL or HTML content
  await page.goto('https://letcode.in/slider');
  const slider = await page.locator('#generate');

  // Move the slider to 75%
  // await slideToPercentage(page, slider, 0.75);\
  await slideToValue(page, slider, 40);
  await page.pause();

  // Add assertions to verify the new value, for example:
  // const value = await page.locator(".value-display").innerText();
  // expect(value).toBe("75"); 
});
