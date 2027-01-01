window.class11AccountancyCh5 = {
  chapter: "Bank Reconciliation Statement",
  tagline: "Class 11 Accountancy — build the base right from zero",
  startFromZero: {
    intro: "Before starting Bank Reconciliation Statement, let's check your basics. Try these 5 quick questions. If you get any wrong, read the refresher below.",
    diagnostic: [
      { question: "A bank reconciliation statement is prepared by:", options: ["Bank", "Business", "Government", "Auditor"], correct: 1, explanation: "The business prepares the BRS to reconcile its cash book with the bank statement." },
      { question: "The bank statement is also called:", options: ["Pass book", "Cash book", "Ledger", "Journal"], correct: 0, explanation: "The bank statement (pass book) is a copy of the customer's account in the bank's books." },
      { question: "A cheque issued but not yet presented for payment causes:", options: ["Bank balance > Cash book balance", "Cash book balance > Bank balance", "No difference", "Both equal"], correct: 1, explanation: "Cheques issued but not presented: cash book is reduced, but bank hasn't paid yet → bank balance > cash book balance." },
      { question: "Bank charges are recorded in:", options: ["Cash book only", "Pass book only", "Both cash book and pass book", "Neither"], correct: 1, explanation: "Bank charges are recorded in the pass book (bank statement) but often not yet in the cash book." },
      { question: "A bank overdraft means:", options: ["Positive bank balance", "Negative bank balance", "No balance", "Cash in hand"], correct: 1, explanation: "Bank overdraft is a credit balance in the cash book — the business owes money to the bank." }
    ],
    refreshers: [
      { title: "Meaning and Need of BRS", content: "Bank Reconciliation Statement (BRS): a statement prepared to reconcile the cash book (bank column) balance with the pass book (bank statement) balance.\n• Causes of difference: timing differences and errors.\n• Prepared periodically (monthly, quarterly) by the business.\n• Need: to identify errors, ensure accuracy, detect frauds, and verify balances." },
      { title: "Causes of Difference", content: "Timing differences:\n• Cheques issued but not yet presented for payment.\n• Cheques deposited but not yet collected/credited by bank.\n• Bank charges/interest debited by bank but not recorded in cash book.\n• Interest/dividends credited by bank but not recorded in cash book.\n• Direct payments by bank (standing instructions).\n• Direct deposits by customers into bank.\nErrors:\n• Wrong entries in cash book or pass book." },
      { title: "Preparation of BRS", content: "Two approaches:\n1. Start with cash book balance (Dr.) and adjust for items not recorded:\n   • Add: cheques issued not presented, interest credited, direct deposits.\n   • Less: cheques deposited not credited, bank charges, direct payments.\n2. Start with pass book balance (Cr.) and reverse the adjustments.\n• Overdraft: start with overdraft balance and reverse additions/subtractions.\n• Final balance must match the other book." }
    ]
  },
  understand: [
    { title: "Meaning and Importance of BRS", content: "Bank Reconciliation Statement reconciles the bank column of the cash book with the bank statement (pass book).\n• Prepared by the business (customer), not the bank.\n• Prepared at regular intervals.\nImportance:\n• Identifies causes of difference.\n• Detects errors and frauds.\n• Ensures accuracy of both books.\n• Helps in financial reporting." },
    { title: "Causes of Difference: Timing Differences", content: "Items causing timing differences:\n• Cheques issued but not presented for payment: cash book reduced, bank not yet paid → bank balance higher.\n• Cheques deposited but not credited: cash book increased, bank not yet credited → cash book balance higher.\n• Bank charges/interest: bank debits, cash book not yet recorded.\n• Interest/dividend credited by bank: bank credits, cash book not yet recorded.\n• Direct payments by bank (standing instructions): bank debits, cash book not yet recorded.\n• Direct deposits by customers: bank credits, cash book not yet recorded." },
    { title: "Causes of Difference: Errors", content: "Errors in cash book:\n• Wrong totalling, wrong posting, omission.\nErrors in pass book:\n• Wrong entry by bank, wrong totalling.\n• These errors can be one-sided or two-sided.\n• BRS helps identify and correct these errors." },
    { title: "Preparation of BRS", content: "Method 1 — Start with cash book balance (Dr.):\n• Add: cheques issued not presented, interest credited by bank, direct deposits.\n• Less: cheques deposited not credited, bank charges, direct payments.\nMethod 2 — Start with pass book balance (Cr.):\n• Reverse the above.\nOverdraft:\n• Start with overdraft balance.\n• Reverse additions and subtractions.\n• If overdraft → treated as negative balance." },
    { title: "Bank Overdraft", content: "Bank overdraft: credit balance in the cash book; the business has withdrawn more than its deposit.\n• In BRS, overdraft is treated as a negative balance.\n• Start with overdraft and adjust:\n  – Add: cheques deposited not credited, bank charges.\n  – Less: cheques issued not presented, interest credited.\n• Final balance must agree with the other book." }
  ],
  examples: [
    { title: "Example 1: Cheque issued not presented", steps: ["Cash book balance ₹10,000 (Dr.); cheques issued ₹2,000 not yet presented.", "Add ₹2,000 to cash book balance → bank balance ₹12,000."], answer: "Bank balance = ₹12,000.", why: "Cheques issued reduce cash book but bank hasn't paid yet." },
    { title: "Example 2: Cheque deposited not credited", steps: ["Cash book balance ₹10,000 (Dr.); cheques deposited ₹1,500 not yet credited.", "Less ₹1,500 → bank balance ₹8,500."], answer: "Bank balance = ₹8,500.", why: "Cheques deposited increase cash book but bank hasn't credited yet." },
    { title: "Example 3: Bank charges", steps: ["Cash book balance ₹10,000; bank charges ₹200 not recorded in cash book.", "Less ₹200 → bank balance ₹9,800."], answer: "Bank balance = ₹9,800.", why: "Bank charges reduce bank balance but not yet in cash book." },
    { title: "Example 4: Interest credited", steps: ["Cash book balance ₹10,000; interest credited by bank ₹500 not recorded.", "Add ₹500 → bank balance ₹10,500."], answer: "Bank balance = ₹10,500.", why: "Interest credited increases bank balance but not yet in cash book." },
    { title: "Example 5: Overdraft", steps: ["Cash book overdraft ₹5,000; cheques issued not presented ₹1,000; cheques deposited not credited ₹2,000.", "Start with overdraft (−5,000); add cheques deposited not credited (2,000) → −3,000; less cheques issued not presented (1,000) → −4,000."], answer: "Overdraft = ₹4,000.", why: "For overdraft, reverse the normal additions and subtractions." },
    { title: "Example 6: Direct payment by bank", steps: ["Cash book balance ₹10,000; bank paid insurance premium ₹1,000 directly.", "Less ₹1,000 → bank balance ₹9,000."], answer: "Bank balance = ₹9,000.", why: "Direct payments reduce bank balance but may not be recorded in cash book." }
  ],
  practice: [
    { question: "BRS is prepared by:", options: ["Bank", "Business", "Government", "Auditor"], answer: 1, diagnosis: ["Bank prepares the statement, not BRS.", "Correct! Business prepares the BRS.", "Government is not involved.", "Auditor checks, not prepares."], improveHint: "BRS is prepared by the business." },
    { question: "The bank statement is also called:", options: ["Pass book", "Cash book", "Ledger", "Journal"], answer: 0, diagnosis: ["Correct! Pass book is the bank statement.", "Cash book is maintained by the business.", "Ledger is maintained by the business.", "Journal is original entry."], improveHint: "Bank statement = pass book." },
    { question: "Cheque issued but not presented causes:", options: ["Bank balance > Cash book balance", "Cash book balance > Bank balance", "No difference", "Both equal"], answer: 0, diagnosis: ["Correct! Bank hasn't paid yet, so bank balance is higher.", "Opposite case.", "There is a difference.", "They are not equal."], improveHint: "Cheques issued not presented: bank balance > cash book balance." },
    { question: "Bank charges are recorded in:", options: ["Cash book only", "Pass book only", "Both", "Neither"], answer: 1, diagnosis: ["Cash book may not have it.", "Correct! Bank charges are in pass book first.", "Sometimes in both after reconciliation.", "Not neither."], improveHint: "Bank charges appear in pass book first." },
    { question: "Bank overdraft means:", options: ["Positive balance", "Negative balance", "No balance", "Cash in hand"], answer: 1, diagnosis: ["Positive balance is credit balance.", "Correct! Overdraft is a negative (credit) balance.", "Not zero.", "Overdraft is not cash in hand."], improveHint: "Overdraft = negative balance." },
    { question: "Which item is added to cash book balance?", options: ["Cheques issued not presented", "Bank charges", "Cheques deposited not credited", "Direct payments by bank"], answer: 0, diagnosis: ["Correct! Add cheques issued not presented.", "Bank charges are subtracted.", "Cheques deposited not credited are subtracted.", "Direct payments are subtracted."], improveHint: "Add cheques issued not presented; subtract charges and uncredited deposits." }
  ],
  revision: [
    "BRS reconciles cash book (bank column) with pass book balance.",
    "Prepared by the business at regular intervals.",
    "Causes: timing differences and errors.",
    "Add to cash book: cheques issued not presented, interest credited, direct deposits.",
    "Less from cash book: cheques deposited not credited, bank charges, direct payments.",
    "Overdraft: negative balance; reverse additions/subtractions.",
    "Errors in cash book/pass book cause differences.",
    "Importance: detect errors/frauds, ensure accuracy, verify balances."
  ]
};
