/* ==========================================================================
   USFinCalc — State income tax data (simplified, 2025/2026 estimates)
   ALL 50 STATES + DC.

   IMPORTANT — these are SIMPLIFIED ESTIMATES for a single filer using each
   state's broad rate structure. They ignore state-specific deductions,
   exemptions, credits, local/city taxes, and filing-status differences.
   They are meant for ballpark take-home estimates only. Users must verify
   with their state revenue authority. State rates change frequently; review
   each January.

   Shape per state:
     { name, type: 'none' | 'flat' | 'progressive', rate?, brackets? }
   brackets are marginal on state taxable income (we approximate state
   taxable income as federal gross minus pre-tax deferrals; no state std
   deduction modeled — hence "estimate").
   ========================================================================== */
window.USFC_STATE = {
  vintage: '2025-2026 simplified estimate',

  AL: { name: 'Alabama', type: 'progressive', brackets: [ { upTo: 500, rate: 0.02 }, { upTo: 3000, rate: 0.04 }, { upTo: Infinity, rate: 0.05 } ] },
  AK: { name: 'Alaska', type: 'none' },
  AZ: { name: 'Arizona', type: 'flat', rate: 0.025 },
  // Arkansas AR1000ES uses a transition table above $94,700.
  AR: { tax: function (income) {
    if (income >= 100000) return 3618 + (income - 100000) * 0.037;
    if (income >= 97601) return 3533 + (income - 97601) * 0.037;
    if (income >= 94701) {
      var amounts = [3136,3150,3163,3177,3191,3204,3218,3232,3245,3259,3273,3287,3300,3314,3328,
                     3341,3355,3369,3382,3396,3410,3424,3437,3451,3465,3478,3492,3506,3519];
      return amounts[Math.floor((income - 94701) / 100)];
    }
    if (income >= 30000) return 741 + (income - 30000) * 0.037;
    if (income >= 26400) return 608 + (income - 26400) * 0.037;
    if (income >= 16000) return 255 + (income - 16000) * 0.034;
    if (income >= 11200) return 111 + (income - 11200) * 0.03;
    return Math.max(0, income - 5600) * 0.02;
  }, name: 'Arkansas', type: 'progressive', brackets: [ { upTo: 5600, rate: 0 }, { upTo: 11200, rate: 0.02 }, { upTo: 16000, rate: 0.03 }, { upTo: 26400, rate: 0.034 }, { upTo: Infinity, rate: 0.037 } ] },
  CA: { name: 'California', type: 'progressive', brackets: [ { upTo: 11456, rate: 0.01 }, { upTo: 27157, rate: 0.02 }, { upTo: 42861, rate: 0.04 }, { upTo: 59498, rate: 0.06 }, { upTo: 75197, rate: 0.08 }, { upTo: 384109, rate: 0.093 }, { upTo: 460927, rate: 0.103 }, { upTo: 768213, rate: 0.113 }, { upTo: Infinity, rate: 0.123 } ] },
  CO: { name: 'Colorado', type: 'flat', rate: 0.044 },
  CT: { name: 'Connecticut', type: 'progressive', brackets: [ { upTo: 10000, rate: 0.02 }, { upTo: 50000, rate: 0.045 }, { upTo: 100000, rate: 0.055 }, { upTo: 200000, rate: 0.06 }, { upTo: 250000, rate: 0.065 }, { upTo: 500000, rate: 0.069 }, { upTo: Infinity, rate: 0.0699 } ] },
  DE: { name: 'Delaware', type: 'progressive', brackets: [ { upTo: 2000, rate: 0 }, { upTo: 5000, rate: 0.022 }, { upTo: 10000, rate: 0.039 }, { upTo: 20000, rate: 0.048 }, { upTo: 25000, rate: 0.052 }, { upTo: 60000, rate: 0.0555 }, { upTo: Infinity, rate: 0.066 } ] },
  DC: { name: 'District of Columbia', type: 'progressive', brackets: [ { upTo: 10000, rate: 0.04 }, { upTo: 40000, rate: 0.06 }, { upTo: 60000, rate: 0.065 }, { upTo: 250000, rate: 0.085 }, { upTo: 500000, rate: 0.0925 }, { upTo: 1000000, rate: 0.0975 }, { upTo: Infinity, rate: 0.1075 } ] },
  FL: { name: 'Florida', type: 'none' },
  GA: { name: 'Georgia', type: 'flat', rate: 0.0499 },
  HI: { name: 'Hawaii', type: 'progressive', brackets: [ { upTo: 9600, rate: 0.014 }, { upTo: 14400, rate: 0.032 }, { upTo: 19200, rate: 0.055 }, { upTo: 24000, rate: 0.064 }, { upTo: 36000, rate: 0.068 }, { upTo: 48000, rate: 0.072 }, { upTo: 125000, rate: 0.076 }, { upTo: 175000, rate: 0.079 }, { upTo: 225000, rate: 0.0825 }, { upTo: 275000, rate: 0.09 }, { upTo: 325000, rate: 0.1 }, { upTo: Infinity, rate: 0.11 } ] },
  ID: { notice: 'Idaho uses 5.3% without the indexed zero-rate band. This can overstate tax. Check the annual Idaho schedule.', name: 'Idaho', type: 'flat', rate: 0.053 },
  IL: { name: 'Illinois', type: 'flat', rate: 0.0495 },
  IN: { name: 'Indiana', type: 'flat', rate: 0.0295 },
  IA: { name: 'Iowa', type: 'flat', rate: 0.038 },
  KS: { name: 'Kansas', type: 'progressive', brackets: [ { upTo: 23000, rate: 0.052 }, { upTo: Infinity, rate: 0.0558 } ] },
  KY: { name: 'Kentucky', type: 'flat', rate: 0.035 },
  LA: { name: 'Louisiana', type: 'flat', rate: 0.03 },
  ME: { name: 'Maine', type: 'progressive', brackets: [ { upTo: 27400, rate: 0.058 }, { upTo: 64850, rate: 0.0675 }, { upTo: 1000000, rate: 0.0715 }, { upTo: Infinity, rate: 0.0915 } ] },
  MD: { name: 'Maryland', type: 'progressive', brackets: [ { upTo: 1000, rate: 0.02 }, { upTo: 2000, rate: 0.03 }, { upTo: 3000, rate: 0.04 }, { upTo: 100000, rate: 0.0475 }, { upTo: 125000, rate: 0.05 }, { upTo: 150000, rate: 0.0525 }, { upTo: 250000, rate: 0.055 }, { upTo: 500000, rate: 0.0575 }, { upTo: 1000000, rate: 0.0625 }, { upTo: Infinity, rate: 0.065 } ] },
  MA: { name: 'Massachusetts', type: 'progressive', brackets: [ { upTo: 1107750, rate: 0.05 }, { upTo: Infinity, rate: 0.09 } ] },
  MI: { name: 'Michigan', type: 'flat', rate: 0.0425 },
  MN: { name: 'Minnesota', type: 'progressive', brackets: [ { upTo: 33310, rate: 0.0535 }, { upTo: 109430, rate: 0.068 }, { upTo: 203150, rate: 0.0785 }, { upTo: Infinity, rate: 0.0985 } ] },
  MS: { name: 'Mississippi', type: 'progressive', brackets: [ { upTo: 10000, rate: 0 }, { upTo: Infinity, rate: 0.04 } ] },
  MO: { name: 'Missouri', type: 'progressive', brackets: [ { upTo: 1348, rate: 0 }, { upTo: 2696, rate: 0.02 }, { upTo: 4044, rate: 0.025 }, { upTo: 5392, rate: 0.03 }, { upTo: 6740, rate: 0.035 }, { upTo: 8088, rate: 0.04 }, { upTo: 9436, rate: 0.045 }, { upTo: Infinity, rate: 0.047 } ] }
};

Object.assign(window.USFC_STATE, {
  MT: { name: 'Montana', type: 'progressive', brackets: [ { upTo: 47500, rate: 0.047 }, { upTo: Infinity, rate: 0.0565 } ] },
  NE: { name: 'Nebraska', type: 'progressive', brackets: [ { upTo: 4130, rate: 0.0246 }, { upTo: 24760, rate: 0.0351 }, { upTo: 39900, rate: 0.0455 }, { upTo: Infinity, rate: 0.0455 } ] },
  NV: { name: 'Nevada', type: 'none' },
  NH: { name: 'New Hampshire', type: 'none' },
  NJ: { name: 'New Jersey', type: 'progressive', brackets: [ { upTo: 20000, rate: 0.014 }, { upTo: 35000, rate: 0.0175 }, { upTo: 40000, rate: 0.035 }, { upTo: 75000, rate: 0.05525 }, { upTo: 500000, rate: 0.0637 }, { upTo: 1000000, rate: 0.0897 }, { upTo: Infinity, rate: 0.1075 } ] },
  NM: { name: 'New Mexico', type: 'progressive', brackets: [ { upTo: 5500, rate: 0.015 }, { upTo: 16500, rate: 0.032 }, { upTo: 33500, rate: 0.043 }, { upTo: 66500, rate: 0.047 }, { upTo: 210000, rate: 0.049 }, { upTo: Infinity, rate: 0.059 } ] },
  NY: { name: 'New York', type: 'progressive', brackets: [ { upTo: 8500, rate: 0.039 }, { upTo: 11700, rate: 0.044 }, { upTo: 13900, rate: 0.0515 }, { upTo: 80650, rate: 0.054 }, { upTo: 215400, rate: 0.059 }, { upTo: 1077550, rate: 0.0685 }, { upTo: 5000000, rate: 0.0965 }, { upTo: 25000000, rate: 0.103 }, { upTo: Infinity, rate: 0.109 } ] },
  NC: { name: 'North Carolina', type: 'flat', rate: 0.0399 },
  ND: { name: 'North Dakota', type: 'progressive', brackets: [ { upTo: 49575, rate: 0 }, { upTo: 250400, rate: 0.0195 }, { upTo: Infinity, rate: 0.025 } ] },
  // IT 1040 line 7. The base amount applies only above the threshold.
  OH: { name: 'Ohio', type: 'progressive', tax: function (income) {
    return income <= 26050 ? 0 : 332 + (income - 26050) * 0.0275;
  }, brackets: [ { upTo: 26050, rate: 0 }, { upTo: Infinity, rate: 0.0275 } ] },
  OK: { name: 'Oklahoma', type: 'progressive', brackets: [ { upTo: 3750, rate: 0 }, { upTo: 4900, rate: 0.025 }, { upTo: 7200, rate: 0.035 }, { upTo: Infinity, rate: 0.045 } ] },
  OR: { name: 'Oregon', type: 'progressive', brackets: [ { upTo: 4550, rate: 0.0475 }, { upTo: 11400, rate: 0.0675 }, { upTo: 125000, rate: 0.0875 }, { upTo: Infinity, rate: 0.099 } ] },
  PA: { name: 'Pennsylvania', type: 'flat', rate: 0.0307 },
  RI: { name: 'Rhode Island', type: 'progressive', brackets: [ { upTo: 82050, rate: 0.0375 }, { upTo: 186450, rate: 0.0475 }, { upTo: Infinity, rate: 0.0599 } ] },
  SC: { name: 'South Carolina', type: 'progressive', brackets: [ { upTo: 30000, rate: 0.0199 }, { upTo: Infinity, rate: 0.0521 } ] },
  SD: { name: 'South Dakota', type: 'none' },
  TN: { name: 'Tennessee', type: 'none' },
  TX: { name: 'Texas', type: 'none' },
  UT: { name: 'Utah', type: 'flat', rate: 0.0445 },
  VT: { notice: 'Vermont uses the preliminary 2026 IN-114 schedule. Final thresholds may differ.', name: 'Vermont', type: 'progressive', brackets: [ { upTo: 50750, rate: 0.0335 }, { upTo: 122850, rate: 0.066 }, { upTo: 256300, rate: 0.076 }, { upTo: Infinity, rate: 0.0875 } ] },
  VA: { name: 'Virginia', type: 'progressive', brackets: [ { upTo: 3000, rate: 0.02 }, { upTo: 5000, rate: 0.03 }, { upTo: 17000, rate: 0.05 }, { upTo: Infinity, rate: 0.0575 } ] },
  WA: { name: 'Washington', type: 'none' },
  WV: { name: 'West Virginia', type: 'progressive', brackets: [ { upTo: 10000, rate: 0.0211 }, { upTo: 25000, rate: 0.0281 }, { upTo: 40000, rate: 0.0316 }, { upTo: 60000, rate: 0.0422 }, { upTo: Infinity, rate: 0.0458 } ] },
  WI: { name: 'Wisconsin', type: 'progressive', brackets: [ { upTo: 15110, rate: 0.035 }, { upTo: 51950, rate: 0.044 }, { upTo: 332720, rate: 0.053 }, { upTo: Infinity, rate: 0.0765 } ] },
  WY: { name: 'Wyoming', type: 'none' }
});
