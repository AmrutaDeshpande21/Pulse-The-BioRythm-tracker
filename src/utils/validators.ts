export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
    return password.length >= 6;
};

export const validateHabitName = (name: string): boolean => {
    return name.trim().length > 0;
};

export const validateMoodSelection = (mood: string): boolean => {
    const validMoods = ['happy', 'sad', 'neutral', 'anxious', 'excited'];
    return validMoods.includes(mood);
};