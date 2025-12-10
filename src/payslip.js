const payslip = {
  month: "Oct 2025",

  employee: {
    code: "220591",
    name: "Bellana Rambabu",
    designation: "Sr. MGR Finance and Accounts",
    department: "Accounts",
    dob: "01/08/1977",
    pan: "AHSPB6553A",
    uan: "101411998406",
    account: "313224024777",
    ifsc: "SBIN0015853",
    joining: "01/05/2023",
    regime: "New Regime",
  },

  summary: {
    netPay: "1,08,679",
    grossPay: "1,37,500",
    deductions: "37,500",
  },

  grossList: [
    ["Basic", "56,250", "56,250"],
    ["House Rent Allowance", "28,125", "28,125", true],
    ["Special Allowance", "14,925", "14,925"],
    ["Leave & Travel Allowance", "11,250", "11,250", true],
    ["PF Employer Contribution", "1,950", "1,950"],
    ["Encashment of 14 ELs", "25,340", "25,340"],
  ],

  deductionList: [
    ["Tax Deducted at Source", "25,211", "25,211"],
    ["PF Employee Contribution", "1,800", "1,800", true],
    ["PF Employer Contribution", "1,800", "1,800"],
    ["PF EDLI & Admin Charges", "150", "150", true],
    ["Professional Tax", "200", "200"],
  ],

  yearlyTax: [
    ["Basic Salary", "6,63,250", "0", "6,63,250"],
    ["House Rent Allowance", "28,125", "0", "28,125", true],
    ["Special Allowance", "14,925", "0", "14,925"],
    ["Leave & Travel Allowance", "11,250", "0", "11,250", true],
    ["PF Employer Contribution", "1,950", "0", "1,950"],
    ["Encashment of 14 ELs", "25,340", "0", "25,340", true],
  ],

  taxableIncome: {
    annualSalary: "28,125",
    standardDeduction: "11,250",
    grossPay: "1,37,840",
  },

  tax2025: [
    ["Tax on Payable Income", "71,541", true],
    ["Education Cess", "2,862"],
    ["Tax Deducted Till Date", "2,862", true],
    ["Net Tax", "2,862"],
    ["Gross", "1,37,840", true],
  ],
};
export default payslip