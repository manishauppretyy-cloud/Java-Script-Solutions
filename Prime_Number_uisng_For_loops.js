function generatePrimes(n) 
{
    let primes = [];
  
    for (let num = 0; num <30; num++) 
    {
      let isPrime = true;
  
      for (let divisor = 2; divisor * divisor <= num; divisor++) 
      {
        if (num % divisor === 0) 
        {
          isPrime = false;
          break;
        }
      }
  
      if (isPrime) 
      {
        primes.push(num);
      }
    }
  
    return primes;
  }
  
  console.log(generatePrimes(30));
  