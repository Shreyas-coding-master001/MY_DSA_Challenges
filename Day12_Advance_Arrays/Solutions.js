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

console.log(maxSubArray([-2,1,-3,4,-1,2,1,-5,4]));

module.exports = { mergeArrays, removeDuplicates, duplicateZeros };