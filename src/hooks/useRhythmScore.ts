import { useEffect, useState } from 'react';
import { calculateRhythmScore } from '../utils/rhythm';
import { useFirestore } from './useFirestore';

const useRhythmScore = (userId) => {
    const [rhythmScore, setRhythmScore] = useState(0);
    const { getUserData } = useFirestore();

    useEffect(() => {
        const fetchData = async () => {
            if (userId) {
                const userData = await getUserData(userId);
                if (userData) {
                    const score = calculateRhythmScore(userData);
                    setRhythmScore(score);
                }
            }
        };

        fetchData();
    }, [userId, getUserData]);

    return rhythmScore;
};

export default useRhythmScore;