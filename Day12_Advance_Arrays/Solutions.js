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

console.log(removeDuplicates([0,0,1,1,1,2,2,3,3,4]));

module.exports = { mergeArrays, removeDuplicates };