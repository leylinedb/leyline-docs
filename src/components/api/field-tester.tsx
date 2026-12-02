'use client';

import { useId, useState } from 'react';
import { CheckIcon, FlaskConicalIcon, XIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverDescription, PopoverHeader, PopoverTitle, PopoverTrigger } from '@/components/ui/popover';
import { cn } from '@/lib/utils';

/**
 * The constraints a value can be checked against in the browser, as the
 * model states them. Strings count length in Unicode code points, as the
 * service does; a pattern matches anywhere unless it anchors itself.
 */
export interface FieldRules {
  kind: 'string' | 'integer' | 'number';
  length?: { min: number | null; max: number | null };
  range?: { min: number | string | null; max: number | string | null };
  pattern?: string;
}

interface Check {
  label: string;
  ok: boolean;
}

function bounds(min: number | string | null, max: number | string | null, unit = ''): string {
  if (min != null && max != null) return min === max ? `exactly ${min}${unit}` : `${min}–${max}${unit}`;
  if (min != null) return `at least ${min}${unit}`;
  return `at most ${max}${unit}`;
}

/** Preserve all digits, including JSON's decimal and exponent forms. */
function integer(value: string): bigint | null {
  const [mantissa, exponent = '0'] = value.toLowerCase().split('e');
  const [whole, fraction = ''] = mantissa.split('.');
  const digits = whole.replace('-', '') + fraction;
  if (/^0+$/.test(digits)) return 0n;
  const shift = Number(exponent) - fraction.length;
  if (!Number.isSafeInteger(shift)) return null;
  let result: string;
  if (shift >= 0) {
    // Finite JSON numbers need at most 309 integer digits.
    if (shift > 309) return null;
    result = digits + '0'.repeat(shift);
  } else {
    const split = digits.length + shift;
    if (split < 0) return /^0+$/.test(digits) ? 0n : null;
    if (!/^0*$/.test(digits.slice(split))) return null;
    result = digits.slice(0, split) || '0';
  }
  return BigInt((whole.startsWith('-') ? '-' : '') + result);
}

function checks(rules: FieldRules, value: string): Check[] {
  const out: Check[] = [];
  if (rules.kind === 'string') {
    const length = [...value].length;
    if (rules.length) {
      const { min, max } = rules.length;
      out.push({
        label: `${bounds(min, max, ' characters')} (${length})`,
        ok: (min == null || length >= min) && (max == null || length <= max),
      });
    }
    if (rules.pattern) {
      let ok = false;
      try {
        ok = new RegExp(rules.pattern, 'u').test(value);
      } catch {
        ok = false;
      }
      out.push({ label: `matches ${rules.pattern}`, ok });
    }
    return out;
  }
  const literal = value.trim();
  const n = Number(literal);
  const isNumber = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(literal) && Number.isFinite(n);
  const exact = isNumber && rules.kind === 'integer' ? integer(literal) : null;
  out.push({
    label: rules.kind === 'integer' ? 'is a whole number' : 'is a number',
    ok: isNumber && (rules.kind !== 'integer' || exact !== null),
  });
  if (rules.range) {
    const { min, max } = rules.range;
    out.push({
      label: bounds(min, max),
      ok: rules.kind === 'integer'
        ? exact !== null && (min == null || exact >= BigInt(min)) && (max == null || exact <= BigInt(max))
        : isNumber && (min == null || n >= Number(min)) && (max == null || n <= Number(max)),
    });
  }
  return out;
}

/**
 * "Test": a field's constraints, checked live against a value the reader
 * types, so a pattern or a length limit can be tried before a request
 * fails on it.
 */
export function FieldTester({ name, rules, className }: { name: string; rules: FieldRules; className?: string }) {
  const [value, setValue] = useState('');
  const id = useId();
  const results = value === '' ? [] : checks(rules, value);
  const valid = results.length > 0 && results.every((c) => c.ok);
  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label={`Test a value for ${name}`}
            className={cn('text-faint data-[popup-open]:text-on', className)}
          />
        }
      >
        <FlaskConicalIcon />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-80">
        <PopoverHeader>
          <PopoverTitle className="font-mono">{name}</PopoverTitle>
          <PopoverDescription>Checked in your browser against the model&apos;s constraints.</PopoverDescription>
        </PopoverHeader>
        <label htmlFor={id} className="sr-only">
          Value for {name}
        </label>
        <Input
          id={id}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={rules.kind === 'string' ? 'Type a value' : 'Type a number'}
          inputMode={rules.kind === 'string' ? undefined : 'decimal'}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={value !== '' && !valid}
          className="font-mono"
        />
        <ul className="flex flex-col gap-1.5 text-xs" aria-live="polite">
          {(value === '' ? checks(rules, value).map((c) => ({ ...c, ok: null })) : results).map((c) => (
            <li key={c.label} className="flex items-start gap-1.5">
              {c.ok === null ? (
                <span className="mt-0.5 size-3.5 shrink-0 rounded-full border border-input" />
              ) : c.ok ? (
                <CheckIcon className="mt-0.5 size-3.5 shrink-0 text-success" />
              ) : (
                <XIcon className="mt-0.5 size-3.5 shrink-0 text-destructive" />
              )}
              <span className={cn('font-mono break-all', c.ok === null ? 'text-faint' : c.ok ? 'text-muted-foreground' : 'text-foreground')}>
                {c.label}
              </span>
            </li>
          ))}
        </ul>
        {value !== '' ? (
          <p className={cn('text-xs font-medium', valid ? 'text-success' : 'text-destructive')}>
            {valid ? 'Valid' : 'Would be rejected with a ValidationException'}
          </p>
        ) : null}
      </PopoverContent>
    </Popover>
  );
}
