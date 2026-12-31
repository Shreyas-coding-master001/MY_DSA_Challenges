/**
 * 88. Merge Sorted Array
 * @link https://leetcode.com/problems/merge-sorted-array/
 * @param {number[]} nums1
 * @param {number} m
 * @param {number[]} nums2
 * @param {number} n
 * @return {void} Do not return anything, modify nums1 in-place instead.
 */
var merge = function(nums1, m, nums2, n) {
    let copy = [...nums1]
    iter1 = 0, iter2= 0
    cond = m+n;

    for(let i=0; i< cond; i++){
        if(nums2[iter2] === undefined) nums1[i] = copy[iter1++];
        else if(copy[iter1] < nums2[iter2] && iter1 < m) nums1[i] = copy[iter1++];
        else if(iter2 < n) nums1[i] = nums2[iter2++];
    }

    // return nums1;    //No need in LeedCode only for Developement Purpose!!
};

//Actual Logic Ase Lagna he!! Upar vala cheating he!!
function mergeArrays(arr1, m, arr2, n) {
    let i=m-1, j=n-1, k=0;

    while(i>=0 && j>=0) {
        if(arr1[i] > arr2[j]) arr1[arr1.length - 1 - k++] = arr1[i--];
        else arr1[arr1.length - 1 - k++] = arr2[j--];
    }

    while(i >= 0) arr1[arr1.length - 1 - k++] = arr1[i--];
    while(j >= 0) arr1[arr1.length - 1 - k++] = arr2[j--];

}

/**
 * 26. Remove Duplicates from Sorted Array
 * @link https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let count = 0;

    for(let i=1; i< nums.length; i++) {
        if(nums[i] > nums[count])  nums[++count] = nums[i];
    }

    return count+1;
};

/**
 * 1089. Duplicate Zeros
 * @link https://leetcode.com/problems/duplicate-zeros/
 * @param {number[]} arr
 * @return {void} Do not return anything, modify arr in-place instead.
 * Time : O(n + n) => O(2n) => O(n)
 */
var duplicateZeros0 = function(arr) {
    let dummyArr = [];

    for(let i=0; i< arr.length; i++) {
        if(arr[i-1] === 0 && i !== 0) {
            dummyArr.push(arr[i]);
            arr[i] = null;
        }
        else if(dummyArr.length !== 0) {
            dummyArr.push(arr[i]);
            let ele = dummyArr.shift();
            arr[i] = ele;
        }   
        
    }

    for(let i=0; i< arr.length; i++) {
        if(arr[i] === null ) arr[i] = 0;
    }

    // return arr;
};

//Better Solution Logic 
function duplicateZeros(arr) {
    // Write your code here
    let i= arr.length - 1,
    j = arr.length - 1;
    
    for(let k=0; k < arr.length; k++) {
        if(arr[k] === 0) j++;
    }
    
    while(j > i) {
        
        if(arr[i] === 0) {
            if(j <= arr.length - 1) arr[j] = 0;
            j--;
        }

        if(j <= arr.length - 1) {
            arr[j] = arr[i];
        }
        j--;
        i--;
    }
    
    return arr;
}

/**
 * 283. Move Zeroes
 * @link https://leetcode.com/problems/move-zeroes/
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function(nums) {
    let count = 0;

    for(let i=0; i< nums.length; i++) {
        if(nums[i] !== 0)  nums[count++] = nums[i];
    }

    while(count < nums.length) {
        nums[count++] = 0;
    }
    
    // return nums;
};

/**
 * 53. Maximum Subarray
 * @link https://leetcode.com/problems/maximum-subarray/description/
 * @param {number[]} nums
 * @return {number}
 */
var maxSubArray = function(nums) {
    let AddSubstring = 0, max = null, lowestNegative = null;

    for(let i=0; i< nums.length; i++) {
        AddSubstring += nums[i];

        if(AddSubstring < 0) {
            if(lowestNegative < nums[i] || lowestNegative === null) lowestNegative = nums[i];
    
            AddSubstring = 0;
        }

        if(max < AddSubstring || (max === null && nums[i] >= 0)) max = AddSubstring;
    }
    
    if(max === null && lowestNegative !== null) max = lowestNegative;

    return max;
};

//Better Approach
// var maxSubArray = function(nums) {
//     let current = nums[0], max = nums[0];

//     for(let i=1; i< nums.length; i++) {
//         current = Math.max(nums[i], current+nums[i]);
//         max = Math.max(max, current);
//     }

//     return max;
// };

/**
 * 169. Majority Element 
 * @link https://leetcode.com/problems/majority-element/
 * @param {number[]} nums
 * @return {number}
 * This is brute force technique
 */
var majorityElement = function(nums) {
    let map = new Map();
    let max = 0, count = null, maxNo = nums[0];

    for(let ditto of nums) {
        count = map.get(ditto) || 0;
        
        if(map.has(ditto)) map.set(ditto, count + 1); 
        else map.set(ditto, 1);

        if(count > max) {
            max = count;
            maxNo = ditto;
        }
    }

    return maxNo;
};

//Best Approach
var majorityElement = function(nums) {
    let max = nums[0], count = null;
    
    for(let ditto of nums) {
        if(count === 0) max = ditto;

        if(ditto === max) count++;
        else count--;
    }

    // if(count === 0) max = nums[nums.length - 1];        //For [2,1,2,1,2,3] will not work
 
    return max;
};


/**
 * 121. Best Time to Buy and Sell Stock
 * @link https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let buy=prices[0], sell=0, ans = 0;
    for(let i=1; i< prices.length; i++) {
        if(buy > prices[i]) {
            buy = prices[i];
            sell = 0;
        }
        else if(sell < prices[i] ) sell = prices[i];

        if(ans < sell - buy) ans = sell - buy;
    }
    if(ans > 0) return ans;
    return 0;
};

/**
 * @link https://leetcode.com/problems/sort-colors/
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var sortColors = function(nums) {
    let start = 0, end= nums.length - 1;
    let i=0
    while(start < end && i <= end){
        if(nums[i] == 0) {
            let temp = nums[i];
            nums[i] = nums[start];
            nums[start++] = temp;
        }else if(nums[i] == 2){
            let temp = nums[i];
            nums[i] = nums[end];
            nums[end--] = temp;
            continue;
        }
        
        i++;
    }

    return nums;
};

/**
 * 42. Trapping Rain Water
 * @link https://leetcode.com/problems/trapping-rain-water/description/
 * @param {number[]} height
 * @return {number}
 */

/**
 * Calculate how much rain water can be trapped.
 * @param {number[]} height - Elevation map
 * @return {number}
 */
var trap = function(height) {
    let leftMax = height[0], rightMax = height[height.length - 1],
    left=0, right=height.length-1, trapWater = 0;

    while(left <= right) {
        leftMax = Math.max(leftMax, height[left]);
        rightMax = Math.max(rightMax, height[right]);

        if(leftMax < rightMax) trapWater += leftMax - height[left++];
        else trapWater += rightMax - height[right--];
    }

    return trapWater;
    
};

//Another One Method
var trap1 = function(height) {
    let left = [], right = [], 
    leftMax = height[0], rightMax = height[height.length - 1];

    let trapWater = 0;

    for(let i=0; i< height.length; i++) {
        if(height[i] > leftMax ) {
            leftMax = height[i];
        }

        left.push(leftMax);
    }

    for(let i= height.length-1; i >= 0; i--) {
        if(height[i] > rightMax) {
            rightMax = height[i];
        }

        right.unshift(rightMax);
    }


    for(let i=0; i< height.length; i++) {
        trapWater += (Math.min(left[i], right[i]) - height[i]);
    }

    return trapWater;
};

//Both TimeLimit Exceeded in LeetCode: OtherWise Proper
//From Columns check each
var trapT = function(height) {
        let trapWater = 0;

        for(let i=0; i < height.length; i++) {
            let leftMax = height[i], rightMax = height[i], j=i, k=i;
            while(j >=0 || k < height.length) {
                if(leftMax < height[j]) leftMax = height[j];
                if(rightMax < height[k]) rightMax = height[k];

                if(j >= 0) j--;
                if(k <= height.length - 1) k++;
            }
            
            trapWater += Math.min(leftMax, rightMax) - height[i];
        }

        return trapWater;
};
//From Rows check each
function trapT(height) {
    // Write your code here
    let maxHeight = Math.max(...height), trapWater = 0, i = 1, previousBlock = null, count = 0;

    while(maxHeight >= i) {
        for(let j=0; j< height.length; j++) {
            let Possible =  height[j] - i;

            if(Possible >= 0) {
                if(previousBlock !== null && count !== 0) {
                    trapWater += count;
                    count = 0;
                }
                previousBlock = j;
            }else if(previousBlock !== null) count++;
        }

        previousBlock = null;
        count=0;
        i++;
    }

    return trapWater;
    
}


/**
 * @link https://leetcode.com/problems/container-with-most-water/
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function(height) {
    let leftMax = 0, rightMax = height.length-1, waterMax = 0;
    while(leftMax <= rightMax) {
        let waterHeight;
        if(height[leftMax] < height[rightMax]){
            waterHeight= height[leftMax] * (rightMax-leftMax);
            leftMax++;
        }
        else {
            waterHeight= height[rightMax] * (rightMax-leftMax);
            rightMax--;
        }

        waterMax = Math.max(waterHeight, waterMax);
    }

    return waterMax;
};

console.log(maxArea([1,8,6,2,5,4,8,3,7])); 

module.exports = { mergeArrays, removeDuplicates, duplicateZeros, trap };