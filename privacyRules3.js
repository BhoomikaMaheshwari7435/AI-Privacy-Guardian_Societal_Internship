/*
===========================================
AI Privacy Guardian
Privacy Rules - Part 3
Permissions, Security & Compliance
Version 2.0
===========================================
*/

PRIVACY_RULES.push(

/* ======================================
PERMISSIONS
====================================== */

{
    keyword: "camera",
    category: "Permissions",
    risk: 15,
    level: "High",
    message: "Requests camera access."
},

{
    keyword: "microphone",
    category: "Permissions",
    risk: 15,
    level: "High",
    message: "Requests microphone access."
},

{
    keyword: "contacts",
    category: "Permissions",
    risk: 15,
    level: "High",
    message: "Requests access to contacts."
},

{
    keyword: "calendar",
    category: "Permissions",
    risk: 10,
    level: "Medium",
    message: "Requests calendar access."
},

{
    keyword: "sms",
    category: "Permissions",
    risk: 15,
    level: "High",
    message: "Requests SMS access."
},

{
    keyword: "bluetooth",
    category: "Permissions",
    risk: 8,
    level: "Medium",
    message: "Uses Bluetooth."
},

{
    keyword: "nearby devices",
    category: "Permissions",
    risk: 8,
    level: "Medium",
    message: "Accesses nearby devices."
},

{
    keyword: "notifications",
    category: "Permissions",
    risk: 5,
    level: "Low",
    message: "Requests notification permission."
},

{
    keyword: "clipboard",
    category: "Permissions",
    risk: 12,
    level: "Medium",
    message: "Accesses clipboard."
},

{
    keyword: "background location",
    category: "Permissions",
    risk: 18,
    level: "High",
    message: "Uses background location."
},

/* ======================================
SECURITY
====================================== */

{
    keyword: "password",
    category: "Security",
    risk: 5,
    level: "Low",
    message: "Stores passwords."
},

{
    keyword: "authentication",
    category: "Security",
    risk: 4,
    level: "Low",
    message: "Uses authentication."
},

{
    keyword: "login",
    category: "Security",
    risk: 3,
    level: "Low",
    message: "Requires user login."
},

{
    keyword: "two-factor authentication",
    category: "Security",
    risk: 2,
    level: "Low",
    message: "Supports two-factor authentication."
},

{
    keyword: "security monitoring",
    category: "Security",
    risk: 3,
    level: "Low",
    message: "Performs security monitoring."
},

/* ======================================
DATA STORAGE
====================================== */

{
    keyword: "retain your information",
    category: "Data Storage",
    risk: 8,
    level: "Medium",
    message: "Retains user information."
},

{
    keyword: "data retention",
    category: "Data Storage",
    risk: 8,
    level: "Medium",
    message: "Stores data for a period."
},

{
    keyword: "store your data",
    category: "Data Storage",
    risk: 8,
    level: "Medium",
    message: "Stores user data."
},

{
    keyword: "backup",
    category: "Data Storage",
    risk: 4,
    level: "Low",
    message: "Creates data backups."
},

{
    keyword: "cloud storage",
    category: "Data Storage",
    risk: 6,
    level: "Medium",
    message: "Uses cloud storage."
},

/* ======================================
DATA DELETION
====================================== */

{
    keyword: "delete your account",
    category: "User Rights",
    risk: 2,
    level: "Low",
    message: "Allows account deletion."
},

{
    keyword: "delete your data",
    category: "User Rights",
    risk: 2,
    level: "Low",
    message: "Allows data deletion."
},

{
    keyword: "download your data",
    category: "User Rights",
    risk: 2,
    level: "Low",
    message: "Allows downloading user data."
},

{
    keyword: "data portability",
    category: "User Rights",
    risk: 2,
    level: "Low",
    message: "Supports data portability."
},

/* ======================================
LEGAL COMPLIANCE
====================================== */

{
    keyword: "gdpr",
    category: "Compliance",
    risk: 1,
    level: "Low",
    message: "References GDPR."
},

{
    keyword: "ccpa",
    category: "Compliance",
    risk: 1,
    level: "Low",
    message: "References CCPA."
},

{
    keyword: "privacy act",
    category: "Compliance",
    risk: 1,
    level: "Low",
    message: "References privacy regulations."
},

{
    keyword: "legal obligation",
    category: "Compliance",
    risk: 3,
    level: "Low",
    message: "Processes data for legal obligations."
},

/* ======================================
CHILDREN
====================================== */

{
    keyword: "children",
    category: "Children",
    risk: 5,
    level: "Medium",
    message: "Mentions children's privacy."
},

{
    keyword: "under 13",
    category: "Children",
    risk: 5,
    level: "Medium",
    message: "Mentions children under 13."
},

{
    keyword: "minor",
    category: "Children",
    risk: 5,
    level: "Medium",
    message: "Mentions minors."
},

/* ======================================
BIOMETRIC
====================================== */

{
    keyword: "biometric",
    category: "Biometric",
    risk: 18,
    level: "High",
    message: "Collects biometric information."
},

{
    keyword: "facial recognition",
    category: "Biometric",
    risk: 20,
    level: "High",
    message: "Uses facial recognition."
},

{
    keyword: "fingerprint",
    category: "Biometric",
    risk: 18,
    level: "High",
    message: "Uses fingerprint data."
}

);