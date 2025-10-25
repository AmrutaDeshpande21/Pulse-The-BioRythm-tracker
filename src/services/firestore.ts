import { firestore } from './firebase';

export const addHabit = async (userId, habit) => {
    try {
        await firestore.collection('users').doc(userId).collection('habits').add(habit);
    } catch (error) {
        console.error("Error adding habit: ", error);
    }
};

export const getHabits = async (userId) => {
    try {
        const snapshot = await firestore.collection('users').doc(userId).collection('habits').get();
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    } catch (error) {
        console.error("Error fetching habits: ", error);
        return [];
    }
};

export const updateHabit = async (userId, habitId, updatedHabit) => {
    try {
        await firestore.collection('users').doc(userId).collection('habits').doc(habitId).update(updatedHabit);
    } catch (error) {
        console.error("Error updating habit: ", error);
    }
};

export const deleteHabit = async (userId, habitId) => {
    try {
        await firestore.collection('users').doc(userId).collection('habits').doc(habitId).delete();
    } catch (error) {
        console.error("Error deleting habit: ", error);
    }
};