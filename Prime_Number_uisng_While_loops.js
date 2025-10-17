function generatePrimes(n) {
  let primes = [];
  let i = 2;
  while (i <= n) {
    let isPrime = true;
    let j = 2;
    while (j <= Math.sqrt(i)) {
      if (i % j === 0) {
        isPrime = false;
        break;
      }
      j++;
    }
    if (isPrime) {
      primes.push(i);
    }
    i++;
  }
  return primes;
}

console.log(generatePrimes(50));
