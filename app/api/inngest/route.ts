import {serve} from "inngest/next";
import {inngest} from "@/lib/inngest/client";
import {
    checkPriceAlerts,
    sendDailyNewsSummary,
    sendInactiveUserReminders,
    sendSignUpEmail,
} from "@/lib/inngest/functions";

const registeredFunctions = [
    ...(process.env.ENABLE_WELCOME_EMAILS === 'true' ? [sendSignUpEmail] : []),
    ...(process.env.ENABLE_DAILY_EMAIL_JOBS === 'true'
        ? [sendDailyNewsSummary, checkPriceAlerts, sendInactiveUserReminders]
        : []),
];

export const { GET, POST, PUT } = serve({
    client: inngest,
    functions: registeredFunctions,
});
