const nums = [1,2,3,4,5];
const target = 6;
function twoSum(nums: number[], target: number){
    const seen = new Map<number , number>();

    for (let i=0; i<nums.length;i++){
        
        const diff = target - nums[i];

        if (seen.has(diff)){
        return ([seen.get(diff),i]);
        }
        seen.set(nums[i],i)
    }
    
};

console.log(twoSum(nums,target))