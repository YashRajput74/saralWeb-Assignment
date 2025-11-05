/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
    ranges.sort((a, b) => a[0] - b[0]);

    const mergedRanges = [];

    for (let i = 0; i < ranges.length; i++) {
        const currentRange = ranges[i];

        if (mergedRanges.length === 0) {
            mergedRanges.push(currentRange);
            continue;
        }

        const lastMergedRange = mergedRanges[mergedRanges.length - 1];

        if (currentRange[0] <= lastMergedRange[1] + threshold) {
            lastMergedRange[1] = Math.max(lastMergedRange[1], currentRange[1]);
        }
        else {
            mergedRanges.push(currentRange);
        }
    }

    return mergedRanges;
};

module.exports = {
    mergeTimeRanges
};
