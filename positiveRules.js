/*
===========================================
AI Privacy Guardian
Positive Privacy Rules
Version 2.0
===========================================
*/

const POSITIVE_RULES = [

/* ======================================
DATA PROTECTION
====================================== */

{
    keyword: "we do not sell your personal information",
    score: 15,
    message: "The website states it does not sell personal information."
},

{
    keyword: "we do not sell your information",
    score: 15,
    message: "The website does not sell user information."
},

{
    keyword: "we never sell your data",
    score: 18,
    message: "The website never sells user data."
},

{
    keyword: "your data is never sold",
    score: 18,
    message: "The website protects users from data selling."
},

{
    keyword: "data minimization",
    score: 8,
    message: "The website follows data minimization."
},

/* ======================================
USER RIGHTS
====================================== */

{
    keyword: "delete your account",
    score: 8,
    message: "Users can delete their account."
},

{
    keyword: "delete your data",
    score: 10,
    message: "Users can delete their personal data."
},

{
    keyword: "download your data",
    score: 8,
    message: "Users can download their data."
},

{
    keyword: "data portability",
    score: 6,
    message: "Supports data portability."
},

{
    keyword: "withdraw your consent",
    score: 8,
    message: "Users can withdraw consent."
},

/* ======================================
SECURITY
====================================== */

{
    keyword: "encryption",
    score: 8,
    message: "Uses encryption."
},

{
    keyword: "end-to-end encryption",
    score: 12,
    message: "Uses end-to-end encryption."
},

{
    keyword: "encrypted",
    score: 8,
    message: "Data is encrypted."
},

{
    keyword: "secure servers",
    score: 6,
    message: "Uses secure servers."
},

{
    keyword: "two-factor authentication",
    score: 6,
    message: "Supports two-factor authentication."
},

/* ======================================
LEGAL COMPLIANCE
====================================== */

{
    keyword: "gdpr",
    score: 8,
    message: "Complies with GDPR."
},

{
    keyword: "ccpa",
    score: 8,
    message: "Complies with CCPA."
},

{
    keyword: "privacy by design",
    score: 10,
    message: "Follows Privacy by Design."
},

{
    keyword: "privacy controls",
    score: 6,
    message: "Provides privacy controls."
},

{
    keyword: "security measures",
    score: 6,
    message: "Implements security measures."
},

/* ======================================
TRANSPARENCY
====================================== */

{
    keyword: "contact our privacy team",
    score: 5,
    message: "Provides a privacy contact."
},

{
    keyword: "privacy officer",
    score: 5,
    message: "Has a privacy officer."
},

{
    keyword: "transparency",
    score: 5,
    message: "Emphasizes transparency."
},

{
    keyword: "user control",
    score: 5,
    message: "Provides user control."
}

];