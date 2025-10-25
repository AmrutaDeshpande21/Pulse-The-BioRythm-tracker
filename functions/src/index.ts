import * as functions from 'firebase-functions';
import { calculateRhythmScore } from './calculateRhythmScore';
import { sendReminders } from './sendReminders';

// Cloud Function to calculate the Rhythm Stability Score
export const calculateScore = functions.https.onRequest((request, response) => {
    const userId = request.body.userId;
    const data = request.body.data;

    calculateRhythmScore(userId, data)
        .then(score => {
            response.status(200).send({ score });
        })
        .catch(error => {
            console.error('Error calculating score:', error);
            response.status(500).send({ error: 'Failed to calculate score' });
        });
});

// Cloud Function to send reminders to users
export const remindUsers = functions.pubsub.schedule('every 24 hours').onRun((context) => {
    sendReminders()
        .then(() => {
            console.log('Reminders sent successfully');
        })
        .catch(error => {
            console.error('Error sending reminders:', error);
        });
});