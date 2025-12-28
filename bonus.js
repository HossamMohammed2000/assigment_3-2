var majorityElement = function (nums) {
  const n = nums.length;
  const count = {};
  for (let num of nums) {
    count[num] = (count[num] || 0) + 1;
    if (count[num] > n / 2) {
      return num;
    }
  }
};
