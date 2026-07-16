/*
===========================================
AI Privacy Guardian
Popup Controller
Version 2.0
===========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    const scanButton = document.getElementById("scanButton");

    scanButton.addEventListener("click", scanCurrentPage);

});



function scanCurrentPage() {

    document.getElementById("privacyScore").textContent = "...";
    document.getElementById("riskLevel").textContent = "Scanning...";

    chrome.runtime.sendMessage(

        {
            action: "GET_CURRENT_PAGE_TEXT"
        },

        function(response){

            if(!response || !response.success){

                alert("Unable to scan this webpage.");

                return;

            }

            const result = analyzePrivacy(response.text);

            const recommendations =
                generateRecommendations(result.findings);

            showResult(result,recommendations);

        }

    );

}




function showResult(result,recommendations){

    //-----------------------------------------
    // SCORE
    //-----------------------------------------

    document.getElementById("privacyScore").textContent =
        result.privacyScore + "/100";



    //-----------------------------------------
    // RISK LEVEL
    //-----------------------------------------

    const risk = document.getElementById("riskLevel");

    risk.textContent = result.riskLevel;

    risk.style.color = result.riskColor;



    //-----------------------------------------
    // RAW SCORE
    //-----------------------------------------

    document.getElementById("rawScore").textContent =
        result.rawRiskScore;



    //-----------------------------------------
    // POSITIVE SCORE
    //-----------------------------------------

    document.getElementById("positiveScore").textContent =
        result.positiveScore;



    //-----------------------------------------
    // CONFIDENCE
    //-----------------------------------------

    document.getElementById("confidence").textContent =
        result.confidence + "%";



    //-----------------------------------------
    // NEGATIVE FINDINGS
    //-----------------------------------------

    const findings =
        document.getElementById("findings");

    findings.innerHTML="";

    if(result.findings.length===0){

        findings.innerHTML =
        "<li>No major risks detected.</li>";

    }

    else{

        result.findings.forEach(item=>{

            const li=document.createElement("li");

            li.innerHTML=

            "<strong>"+item.category+"</strong><br>"+

            item.message;

            findings.appendChild(li);

        });

    }



    //-----------------------------------------
    // POSITIVE FINDINGS
    //-----------------------------------------

    const positive =
        document.getElementById("positiveFindings");

    positive.innerHTML="";

    if(result.positiveFindings.length===0){

        positive.innerHTML =
        "<li>No positive privacy practices detected.</li>";

    }

    else{

        result.positiveFindings.forEach(item=>{

            const li=document.createElement("li");

            li.textContent=item.message;

            positive.appendChild(li);

        });

    }



    //-----------------------------------------
    // CATEGORY SUMMARY
    //-----------------------------------------

    const category =
        document.getElementById("categories");

    category.innerHTML="";

    Object.keys(result.categoryCount).forEach(cat=>{

        const li=document.createElement("li");

        li.innerHTML=

        "<strong>"+cat+"</strong> : "+

        result.categoryCount[cat];

        category.appendChild(li);

    });



    //-----------------------------------------
    // RECOMMENDATIONS
    //-----------------------------------------

    const recommend =
        document.getElementById("recommendations");

    recommend.innerHTML="";

    recommendations.forEach(rec=>{

        const li=document.createElement("li");

        li.textContent=rec;

        recommend.appendChild(li);

    });

}