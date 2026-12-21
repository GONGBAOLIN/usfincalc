# AdSense readiness

**Hold review.** This assessment includes local integration and follow-up tests. No deployment, account inspection or review submission occurred. Only Google can decide approval.

## Before requesting review

- [Google's site readiness guidance](https://support.google.com/adsense/answer/7299563?hl=en) emphasizes original value and usable navigation. The battery example separates bill savings from backup value. The EV example shows how the purchase premium changes break-even. Both help readers interpret the numbers. Have an editor reproduce guide examples, check tax-year labels and verify that mobile readers can reach the inputs, results and correction form or email.
- Heat pump fuel and electricity prices now drive tested cost calculations. Check local prices before interpreting results.
- The privacy page now describes advertising conditionally. Verify publisher ownership and production behavior before enabling ads.

## Before enabling ads

- The 404 loader was removed. Check Auto Ads exclusions against [Google inventory guidance](https://support.google.com/publisherpolicies/answer/11112688?hl=en).
- The original dormant loader accepted any saved choice. The revised loader requires an explicit grant. Test network behavior on refusal, acceptance and withdrawal before activation. The custom consent banner alone does not establish certification. For personalized ads in the EEA, UK or Switzerland, confirm a [Google-certified CMP integrated with IAB TCF](https://support.google.com/adsense/answer/13554116?hl=en).
- After a separately authorized release, verify public page rendering, crawl access, canonical destinations and live policies. This review did not test production, network traffic or the AdSense dashboard.

## Integrated decision

Hold review. The credential and self-review cleanup, mobile checks and calculator startup repair passed locally. The solar bill and battery pairing controls are marked reference only. The privacy statement about AdSense is conditional and the 404 loader was removed. Confirm production behavior and consent before activation. Google Help pages could not be retrieved in this environment. Treat the links as review references pending live verification, not a current policy certification.

## Consent follow-up

The ad loader remains disabled. It requires a saved grant and listens for changes across tabs. Cookie settings immediately restores denied signals and reopens the banner. If the ad script had loaded, withdrawal would reload the page to stop third-party execution. The banner and privacy page now describe refusal consistently. Three offline tests passed with node --test tests/consent.test.js, including a simulated loader in a fake DOM. No external script was fetched. Verify cross-tab behavior, storage restrictions, third-party cookies and actual network requests separately before activation.
