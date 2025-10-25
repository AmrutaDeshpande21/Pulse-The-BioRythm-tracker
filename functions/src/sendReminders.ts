import * as functions from 'firebase-functions';
import admin from 'firebase-admin';

admin.initializeApp();

export const sendReminders = functions.pubsub.schedule('every 24 hours').onRun(async (context) => {
    const usersSnapshot = await admin.firestore().collection('users').get();

    const reminders = [];
    usersSnapshot.forEach(userDoc => {
        const userData = userDoc.data();
        const userId = userDoc.id;

        // Logic to determine if a reminder should be sent
        if (shouldSendReminder(userData)) {
            reminders.push({
                userId,
                message: `Hey ${userData.name}, don't forget to log your habits today!`
            });
        }
    });

    // Send reminders (this could be an email, push notification, etc.)
    await Promise.all(reminders.map(reminder => sendReminderToUser(reminder)));

    return null;
});

function shouldSendReminder(userData) {
    // Implement logic to determine if a reminder should be sent
    return true; // Placeholder logic
}

async function sendReminderToUser(reminder) {
    // Implement the logic to send the reminder (e.g., via email or push notification)
    console.log(`Sending reminder to ${reminder.userId}: ${reminder.message}`);
}