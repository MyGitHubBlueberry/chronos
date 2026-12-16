export const resolveRepeatPattern = (patterns, value) => patterns.find((pattern) => pattern.value === value) ?? patterns[0]
