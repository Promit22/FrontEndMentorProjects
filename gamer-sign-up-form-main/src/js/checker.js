const checks = [
  [(v) => Boolean(v.trim()), "Enter a valid name"],
  [(v) => v.length < 3, "Use at least 3 characters"],
  [(v) => v.length > 20, "Max length for callsign is 20"],
];
