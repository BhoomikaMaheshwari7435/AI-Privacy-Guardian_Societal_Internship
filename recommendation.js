/*
===========================================
 AI Privacy Guardian
 Recommendation Engine
 Offline JavaScript Version
===========================================
*/

function generateRecommendations(findings) {

    const recommendations = [];

    findings.forEach(item => {

        switch (item.category) {

            case "Third-Party Sharing":

                recommendations.push(
                    "Review how this website shares your data with third parties before using its services."
                );

                break;

            case "Advertising":

                recommendations.push(
                    "Disable personalized advertisements whenever possible."
                );

                break;

            case "Tracking":

                recommendations.push(
                    "Clear browser cookies regularly and consider blocking third-party cookies."
                );

                break;

            case "Location Data":

                recommendations.push(
                    "Avoid granting location access unless it is absolutely necessary."
                );

                break;

            case "Permissions":

                recommendations.push(
                    "Only allow camera and microphone permissions when required."
                );

                break;

            case "Biometric Data":

                recommendations.push(
                    "Be cautious before sharing biometric information such as fingerprints or facial recognition data."
                );

                break;

            case "Personal Data":

                recommendations.push(
                    "Share only the minimum personal information required."
                );

                break;

            case "Analytics":

                recommendations.push(
                    "Understand how your usage data is collected and analyzed."
                );

                break;

            case "Device Data":

                recommendations.push(
                    "Review what device information is being collected."
                );

                break;

            case "Network Information":

                recommendations.push(
                    "Use a trusted VPN if you want to reduce exposure of your network information."
                );

                break;

            case "Account":

                recommendations.push(
                    "Use a strong and unique password for your account."
                );

                break;

            case "User Profile":

                recommendations.push(
                    "Avoid storing unnecessary profile information online."
                );

                break;

            case "Settings":

                recommendations.push(
                    "Review your privacy settings periodically."
                );

                break;

            case "Data Selling":

                recommendations.push(
                    "Consider avoiding services that state they may sell your personal information."
                );

                break;

        }

    });

    // Remove duplicate recommendations
    return [...new Set(recommendations)];

}