# Playwright GrabDocs Test

This is a simple end-to-end test using **Playwright** that checks if the GrabDocs homepage loads successfully.

## 🧩 Steps to Run

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Run the test**
   ```bash
   npx playwright test
   ```

3. **Expected Output**
   You should see output similar to:
   ```
   Running 1 test using 1 worker
   ✔ [chromium] › tests/grabdocs.spec.ts:3:1 › Check that GrabDocs homepage loads (2s)
   ```

## 🧠 Test Explanation
This test opens [https://grabdocs.com](https://grabdocs.com) and checks that the page title contains the word **GrabDocs**.

This demonstrates that:
- The website is reachable
- The Playwright environment is correctly set up

---

### 💡 For Your Presentation
You can explain:
1. What Playwright is (end-to-end browser automation tool).
2. How this test mimics a real user visiting the site.
3. How Playwright can be extended to test login, forms, and navigation.
