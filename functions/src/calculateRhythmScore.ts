import * as functions from 'firebase-functions';
import admin from 'firebase-admin';

admin.initializeApp();

export const calculateRhythmScore = functions.https.onCall(async (data, context) => {
    if (!context.auth) {
        throw new functions.https.HttpsError('unauthenticated', 'User must be authenticated to calculate rhythm score.');
    }

    const userId = context.auth.uid;
    const { habits, moods, sleepData, movementData } = data;

    // Example calculation logic for Rhythm Stability Score
    const habitScore = habits.reduce((acc, habit) => acc + habit.score, 0) / habits.length || 0;
    const moodScore = moods.reduce((acc, mood) => acc + mood.score, 0) / moods.length || 0;
    const sleepScore = sleepData.reduce((acc, sleep) => acc + sleep.score, 0) / sleepData.length || 0;
    const movementScore = movementData.reduce((acc, movement) => acc + movement.score, 0) / movementData.length || 0;

    const rhythmStabilityScore = (habitScore + moodScore + sleepScore + movementScore) / 4;

    return { rhythmStabilityScore };
});