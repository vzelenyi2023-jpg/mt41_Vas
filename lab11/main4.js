function harmonicSeries(n) {
    if (n <= 0) {
        return 0;
    }

    return 1 / n + harmonicSeries(n - 1);
}

console.log(harmonicSeries(1)); // 1
console.log(harmonicSeries(2)); // 1.5
console.log(harmonicSeries(3)); // 1.8333...
console.log(harmonicSeries(4)); // 2.0833...