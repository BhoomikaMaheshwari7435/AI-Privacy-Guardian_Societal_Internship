/*
===========================================
AI Privacy Guardian
Privacy Rules - Part 1
Data Collection
Version 2.0
===========================================
*/

const PRIVACY_RULES = [

/* ======================================
PERSONAL INFORMATION
====================================== */

{
    keyword: "personal information",
    category: "Personal Data",
    risk: 8,
    level: "Medium",
    message: "Collects personal information."
},

{
    keyword: "personal data",
    category: "Personal Data",
    risk: 8,
    level: "Medium",
    message: "Collects personal data."
},

{
    keyword: "your information",
    category: "Personal Data",
    risk: 6,
    level: "Low",
    message: "References user information."
},

{
    keyword: "name",
    category: "Identity",
    risk: 3,
    level: "Low",
    message: "Collects your name."
},

{
    keyword: "full name",
    category: "Identity",
    risk: 4,
    level: "Low",
    message: "Collects full name."
},

{
    keyword: "email",
    category: "Identity",
    risk: 3,
    level: "Low",
    message: "Collects email address."
},

{
    keyword: "email address",
    category: "Identity",
    risk: 4,
    level: "Low",
    message: "Collects email address."
},

{
    keyword: "phone number",
    category: "Identity",
    risk: 4,
    level: "Low",
    message: "Collects phone number."
},

{
    keyword: "mobile number",
    category: "Identity",
    risk: 4,
    level: "Low",
    message: "Collects mobile number."
},

{
    keyword: "postal address",
    category: "Identity",
    risk: 5,
    level: "Medium",
    message: "Collects postal address."
},

{
    keyword: "date of birth",
    category: "Identity",
    risk: 5,
    level: "Medium",
    message: "Collects date of birth."
},

{
    keyword: "gender",
    category: "Identity",
    risk: 3,
    level: "Low",
    message: "Collects gender."
},

{
    keyword: "profile photo",
    category: "Identity",
    risk: 5,
    level: "Medium",
    message: "Collects profile photo."
},

{
    keyword: "government id",
    category: "Identity",
    risk: 10,
    level: "High",
    message: "Collects government identification."
},

{
    keyword: "passport",
    category: "Identity",
    risk: 10,
    level: "High",
    message: "Collects passport information."
},

{
    keyword: "driving licence",
    category: "Identity",
    risk: 10,
    level: "High",
    message: "Collects driving licence information."
},

{
    keyword: "aadhaar",
    category: "Identity",
    risk: 10,
    level: "High",
    message: "Collects Aadhaar information."
},

{
    keyword: "pan card",
    category: "Identity",
    risk: 10,
    level: "High",
    message: "Collects PAN information."
},

/* ======================================
LOCATION
====================================== */

{
    keyword: "location",
    category: "Location",
    risk: 12,
    level: "High",
    message: "Collects location."
},

{
    keyword: "precise location",
    category: "Location",
    risk: 15,
    level: "High",
    message: "Collects precise location."
},

{
    keyword: "approximate location",
    category: "Location",
    risk: 10,
    level: "Medium",
    message: "Collects approximate location."
},

{
    keyword: "gps",
    category: "Location",
    risk: 15,
    level: "High",
    message: "Uses GPS information."
},

{
    keyword: "geolocation",
    category: "Location",
    risk: 15,
    level: "High",
    message: "Uses geolocation."
},

/* ======================================
DEVICE INFORMATION
====================================== */

{
    keyword: "device information",
    category: "Device",
    risk: 6,
    level: "Medium",
    message: "Collects device information."
},

{
    keyword: "device identifier",
    category: "Device",
    risk: 8,
    level: "Medium",
    message: "Collects device identifier."
},

{
    keyword: "operating system",
    category: "Device",
    risk: 4,
    level: "Low",
    message: "Detects operating system."
},

{
    keyword: "browser",
    category: "Device",
    risk: 4,
    level: "Low",
    message: "Collects browser information."
},

{
    keyword: "ip address",
    category: "Device",
    risk: 8,
    level: "Medium",
    message: "Collects IP address."
},

/* ======================================
FINANCIAL INFORMATION
====================================== */

{
    keyword: "credit card",
    category: "Financial",
    risk: 15,
    level: "High",
    message: "Collects credit card information."
},

{
    keyword: "debit card",
    category: "Financial",
    risk: 15,
    level: "High",
    message: "Collects debit card information."
},

{
    keyword: "bank account",
    category: "Financial",
    risk: 15,
    level: "High",
    message: "Collects bank account information."
},

{
    keyword: "payment information",
    category: "Financial",
    risk: 15,
    level: "High",
    message: "Collects payment information."
},

{
    keyword: "billing information",
    category: "Financial",
    risk: 12,
    level: "High",
    message: "Collects billing information."
}

];