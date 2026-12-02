import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/**
 * An HTTP method, in the colour readers of API docs already expect.
 * `plain` is the sidebar's form: the label alone, no chip around it.
 */
const methodVariants = cva('inline-flex shrink-0 items-center justify-center font-mono font-bold tracking-wide', {
  variants: {
    method: {
      get: 'text-method-get',
      post: 'text-method-post',
      put: 'text-method-put',
      patch: 'text-method-patch',
      delete: 'text-method-delete',
    },
    plain: {
      false: 'h-6 min-w-14 rounded-md border px-2 text-[0.68rem]',
      true: 'w-[2.4rem] justify-end text-[0.62rem]',
    },
  },
  compoundVariants: [
    { plain: false, method: 'get', className: 'border-method-get/30 bg-method-get/10' },
    { plain: false, method: 'post', className: 'border-method-post/30 bg-method-post/10' },
    { plain: false, method: 'put', className: 'border-method-put/30 bg-method-put/10' },
    { plain: false, method: 'patch', className: 'border-method-patch/30 bg-method-patch/10' },
    { plain: false, method: 'delete', className: 'border-method-delete/30 bg-method-delete/10' },
  ],
  defaultVariants: { plain: false },
});

type Method = 'get' | 'post' | 'put' | 'patch' | 'delete';

export function MethodBadge({ method, plain, className }: { method: string; plain?: boolean; className?: string }) {
  const m = method.toLowerCase() as Method;
  return (
    <span className={cn(methodVariants({ method: m, plain }), className)}>{m === 'delete' && plain ? 'DEL' : method.toUpperCase()}</span>
  );
}

/**
 * An HTTP status: green for success, red for a failure of either kind. The
 * brand keeps pink for action and yellow for what is in effect, so neither
 * marks a status.
 */
const statusVariants = cva('inline-flex shrink-0 items-center rounded px-1.5 font-mono text-xs font-semibold tabular-nums', {
  variants: {
    tone: {
      ok: 'bg-success/12 text-success',
      failure: 'bg-destructive/12 text-destructive',
    },
  },
});

export function StatusBadge({ status, className }: { status: number; className?: string }) {
  const tone = status >= 400 ? 'failure' : 'ok';
  return <span className={cn(statusVariants({ tone }), className)}>{status}</span>;
}
