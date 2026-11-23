import { z } from 'zod';

/**
 * Plain-language messages for every rule that does not give its own (decided 2026-11-23): limits and types used to
 * show Zod's own wording ("Too big: expected string to have <=200 characters"). Rules with their own message keep it.
 * Applies to the server and the screens, which both use these schemas.
 */
z.config({
  customError: (issue) => {
    switch (issue.code) {
      case 'too_big': {
        const max = Number(issue.maximum);
        if (issue.origin === 'string') return `Use at most ${max} characters`;
        if (issue.origin === 'array' || issue.origin === 'set') return `Choose at most ${max}`;
        if (issue.origin === 'number' || issue.origin === 'int' || issue.origin === 'bigint') return `Enter ${max} or less`;
        if (issue.origin === 'file') return 'This file is too large';
        return undefined;
      }
      case 'too_small': {
        const min = Number(issue.minimum);
        if (issue.origin === 'string') return min <= 1 ? 'Fill this in' : `Use at least ${min} characters`;
        if (issue.origin === 'array' || issue.origin === 'set') return min <= 1 ? 'Choose at least one' : `Choose at least ${min}`;
        if (issue.origin === 'number' || issue.origin === 'int' || issue.origin === 'bigint') return `Enter ${min} or more`;
        return undefined;
      }
      case 'invalid_type':
        if (issue.expected === 'number' || issue.expected === 'int') return 'Enter a number';
        if (issue.input === undefined || issue.input === null) return 'Fill this in';
        return 'Check this value';
      case 'invalid_value':
        return 'Choose one of the options';
      case 'invalid_format':
        if (issue.format === 'email') return 'Enter a valid email address';
        if (issue.format === 'date') return 'Enter a date';
        if (issue.format === 'uuid') return 'Choose one of the options';
        if (issue.format === 'url') return 'Enter a full web address starting with https://';
        return 'Check the format';
      case 'not_multiple_of':
        return 'Enter a whole number';
      default:
        return undefined;
    }
  },
});
