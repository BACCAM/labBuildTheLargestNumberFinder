function largestOfAll(arr) {
    let finalArray = [];
  
    for(let i = 0; i < arr.length; i++) {
      let max;
  
      for(let j = 0; j < arr[i].length; j++) {
        if(max === undefined){
          max = arr[i][j];
        }
        if(max <= arr[i][j]) {
          max = arr[i][j];
          console.log(max)
        }
      }
      finalArray.push(max);
    }
    return finalArray;
  }
  
  console.log(largestOfAll([[13, 27, 18, 26], [4, 5, 1, 3], [32, 35, 37, 39], [1000, 1001, 857, 1]]));