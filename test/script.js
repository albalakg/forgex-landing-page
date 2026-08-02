/**
 * @param {number[][]} intervals
 * @return {number[][]}
 */
var merge = function(intervals) {
    const newInterval = [];

    intervals.sort((a, b) => a[1] - b[1]);
    console.log({intervals});
    
    for(let i = 0; i < intervals.length; i++) {
        console.log('run ',  + i);
        
        const first = intervals[i][0];
        const second = intervals[i][1];
        console.log({first, second});

        if(i === intervals.length - 1) {
            newInterval.push([first, second]);
            continue;
        }
        
        for(let j = i + 1; j < intervals.length; j++) {
            const first2 = intervals[j][0];
            const second2 = intervals[j][1];
            console.log({first2, second2}, (first >= first2 && first <= second2), (second >= first2 && second <= second2));

            if((first >= first2 && first <= second2) || (second >= first2 && second <= second2)) {
                console.log("true", {i, j}, Math.min(first, first2), Math.max(second, second2));
                newInterval.push([Math.min(first, first2), Math.max(second, second2)]);
                intervals.splice(j, 1);
                console.log({intervals});
                break;
            } else {
                newInterval.push([first, second]);
            }
        }
    }

    return newInterval;
};


// const result = merge([[1,3],[2,6],[8,10],[15,18]]);
// const result = merge([[1,4],[2,3]]);
const result = merge([[1,4],[0,2],[3,5]]);
console.log(result);