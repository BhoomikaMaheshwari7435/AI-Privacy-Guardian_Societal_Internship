/*
===========================================
 AI Privacy Guardian
 Settings Page
===========================================
*/

document.addEventListener("DOMContentLoaded", () => {

    loadSettings();

    document
        .getElementById("saveBtn")
        .addEventListener("click", saveSettings);

});



function saveSettings(){

    const settings={

        highSensitivity:
            document.getElementById("highSensitivity").checked,

        showCategories:
            document.getElementById("showCategories").checked,

        showRecommendations:
            document.getElementById("showRecommendations").checked

    };

    chrome.storage.sync.set(settings,()=>{

        document.getElementById("status").textContent=
        "Settings Saved Successfully.";

        setTimeout(()=>{

            document.getElementById("status").textContent="";

        },2000);

    });

}



function loadSettings(){

    chrome.storage.sync.get(

        {

            highSensitivity:false,

            showCategories:true,

            showRecommendations:true

        },

        (settings)=>{

            document.getElementById("highSensitivity").checked=
            settings.highSensitivity;

            document.getElementById("showCategories").checked=
            settings.showCategories;

            document.getElementById("showRecommendations").checked=
            settings.showRecommendations;

        }

    );

}