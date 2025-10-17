const areaOfCircle = radius => Math.PI * radius * radius;
const circumferenceOfCircle = radius => 2 * Math.PI * radius;

let r = 6;
console.log("Area:", areaOfCircle(r));
console.log("Circumference:", circumferenceOfCircle(r));