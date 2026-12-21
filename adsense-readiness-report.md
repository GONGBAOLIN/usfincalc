# AdSense readiness

**Hold review.** This is a local assessment of revision 73d56b6. Later byline and SEO changes require a final cross-check. No deployment, account inspection or review submission occurred. Only Google can decide approval.

## Before requesting review

- [Google's site readiness guidance](https://support.google.com/adsense/answer/7299563?hl=en) emphasizes original value and usable navigation. The battery example separates bill savings from backup value. The EV example shows how the purchase premium changes break-even. Both help readers interpret the numbers. Have an editor reproduce guide examples, check tax-year labels and verify that mobile readers can reach the inputs, results and correction form or email.
- In assets/js/heat-pump.js, fuelPrice appears in field setup and input reading only. Varying it cannot affect savings. The worked example acknowledges this. Remove the misleading control or implement and test a unit-based comparison before promoting fuel-price sensitivity. Check other controls for the same issue.
- privacy-policy.html describes current ad serving, while assets/js/ads.js is disabled and contains a placeholder client. Reconcile public disclosures with actual production behavior. The same publisher number appears in ads.txt and 44 tracked HTML account tags. Verify ownership and live responses separately.

## Before enabling ads

- [Google's inventory policy](https://support.google.com/publisherpolicies/answer/11112688?hl=en) excludes error and navigation-only screens. The disabled loader is included on 404.html. Exclude this route from ad delivery and check Auto Ads exclusions. No active violation was observed in local code.
- The dormant loader checks for any saved choice, including rejection. Test network behavior on refusal, acceptance and withdrawal before activation. The custom consent banner alone does not establish certification. For personalized ads in the EEA, UK or Switzerland, confirm a [Google-certified CMP integrated with IAB TCF](https://support.google.com/adsense/answer/13554116?hl=en).
- After a separately authorized release, verify public page rendering, crawl access, canonical destinations and live policies. This review did not test production, network traffic or the AdSense dashboard.

## Integrated decision

Hold review. The credential and self-review cleanup, mobile checks and calculator startup repair passed locally. The three unused controls now say reference only. The privacy statement about AdSense is conditional and the 404 loader was removed. Confirm production behavior and consent before activation. Google Help pages could not be retrieved in this environment. Treat the links as review references pending live verification, not a current policy certification.
