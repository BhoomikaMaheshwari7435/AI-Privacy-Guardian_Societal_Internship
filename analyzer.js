/*
===========================================
AI Privacy Guardian
Analyzer Engine
Version 3.0
===========================================
*/

function analyzePrivacy(text) {

    const pageText = text.toLowerCase();

    const findings = [];
    const positiveFindings = [];

    const categoryCount = {};
    const categoryScores = {};

    const matchedNegative = new Set();
    const matchedPositive = new Set();

    const CATEGORY_LIMITS = {

        "Personal Data":10,
        "Identity":8,
        "Location":12,
        "Device":8,
        "Financial":15,

        "Cookies":8,
        "Tracking":12,
        "Analytics":8,

        "Third Party Sharing":18,
        "Advertising":12,
        "Marketing":8,

        "Permissions":15,
        "Security":5,
        "Data Storage":8,
        "User Rights":0,
        "Compliance":0,
        "Children":6,
        "Biometric":18

    };



    //---------------------------------------
    // NEGATIVE RULES
    //---------------------------------------

    PRIVACY_RULES.forEach(rule=>{

        if(pageText.includes(rule.keyword)){

            if(matchedNegative.has(rule.keyword))
                return;

            matchedNegative.add(rule.keyword);

            findings.push(rule);

            categoryCount[rule.category] =
                (categoryCount[rule.category] || 0)+1;

            if(!categoryScores[rule.category])
                categoryScores[rule.category]=0;

            categoryScores[rule.category]+=rule.risk;

            if(categoryScores[rule.category] >
                CATEGORY_LIMITS[rule.category]){

                categoryScores[rule.category] =
                CATEGORY_LIMITS[rule.category];

            }

        }

    });



    //---------------------------------------
    // RAW SCORE
    //---------------------------------------

    let rawRiskScore = 0;

    Object.values(categoryScores).forEach(score=>{

        rawRiskScore += score;

    });



    //---------------------------------------
    // POSITIVE RULES
    //---------------------------------------

    let positiveScore = 0;

    POSITIVE_RULES.forEach(rule=>{

        if(pageText.includes(rule.keyword)){

            if(matchedPositive.has(rule.keyword))
                return;

            matchedPositive.add(rule.keyword);

            positiveFindings.push(rule);

            positiveScore += rule.score;

        }

    });



    //---------------------------------------
    // FINAL SCORE
    //---------------------------------------

    let privacyScore =
        rawRiskScore - positiveScore;

    if(privacyScore < 0)
        privacyScore = 0;

    if(privacyScore >100)
        privacyScore =100;



    //---------------------------------------
    // RISK LEVEL
    //---------------------------------------

    let riskLevel="Low";
    let riskColor="green";

    if(privacyScore>60){

        riskLevel="High";
        riskColor="red";

    }

    else if(privacyScore>30){

        riskLevel="Moderate";
        riskColor="orange";

    }



    //---------------------------------------
    // CONFIDENCE
    //---------------------------------------

    let confidence = Math.min(

        findings.length*5,

        100

    );



    //---------------------------------------
    // RETURN
    //---------------------------------------

    return{

        rawRiskScore,

        positiveScore,

        privacyScore,

        riskLevel,

        riskColor,

        confidence,

        findings,

        positiveFindings,

        categoryCount,

        totalFindings:findings.length,

        totalPositive:positiveFindings.length

    };

}