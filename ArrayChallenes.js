// 1: Always Hungry
function alwaysHungry(arr) {
    var foundFood=false;
 for(var i=0;i<arr.length;i++){
    if(arr[i]==="food"){
        console.log('yummy');
        foundFood=true;
    }
 }   
 if(!foundFood){
    console.log('Im Hungry')
 }
   
}
alwaysHungry([3.14, "food", "pie", true, "food"]);
alwaysHungry([4, 1, 5, 7, 2]);
//////////////////////////////////////////////////
// 3:High Pass Filter
function highPass(arr,cutoff){
         var filteredArr=[];
      for(var i=0;i<arr.length;i++){
         if(arr[i]>cutoff){
           var result= filteredArr.push(arr[i]);
         }
      }
      return filteredArr;

}
var result=highPass([6,8,3,10,-2,5,9],5);
console.log(result);
////////////////////////////////////////////////
// 3:Better than average
function betterThanAverage(arr){
   var sum=0;
   for(var i=0; i<arr.length;i++){
      sum+=arr[i];
   }
   var average=sum/arr.length;
   var count=0;
   for(var i=0;i<arr.length;i++){
        if(arr[i]>average){
         count++;
        }
   }
 
   return count;
}
var result=betterThanAverage([6,8,3,10,-2,5,9]);
console.log(result);

/////////////////////////////////////////////////
// 4:Array Reverse
function reverse(arr){
   var reversed=[];
    for(var i=arr.length-1;i>=0;i--){
       reversed.push(arr[i]);
    }
   return reversed;
}
var result=reverse(["a","b","c","d","e"]);
console.log(result);
//////////////////////////////////////////////
// 5:Fibonacci Array
function fibonacciArray(n){
 var fibArr=[0,1];
 for(var i=2;i<n;i++){
   fibArr.push(fibArr[i-1]+fibArr[i-2]);
 }
 return fibArr;
}
var result=fibonacciArray(10);
console.log(result);