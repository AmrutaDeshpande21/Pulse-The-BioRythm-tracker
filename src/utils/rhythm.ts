export const calculateRhythmStabilityScore = (dataPoints) => {
    if (!dataPoints || dataPoints.length === 0) return 0;

    const total = dataPoints.reduce((acc, point) => acc + point, 0);
    const average = total / dataPoints.length;

    const variance = dataPoints.reduce((acc, point) => acc + Math.pow(point - average, 2), 0) / dataPoints.length;
    const stabilityScore = 1 / (1 + variance); // Higher variance means lower stability

    return Math.round(stabilityScore * 100); // Scale to a percentage
};

export const normalizeDataPoints = (dataPoints) => {
    const min = Math.min(...dataPoints);
    const max = Math.max(...dataPoints);

    return dataPoints.map(point => (point - min) / (max - min));
};

export const generateRhythmWave = (dataPoints) => {
    const normalizedPoints = normalizeDataPoints(dataPoints);
    return normalizedPoints.map((point, index) => ({
        x: index,
        y: point,
    }));
};