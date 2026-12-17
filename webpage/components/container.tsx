import { cn } from '@/lib/cn';

export function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={cn('mx-auto w-full max-w-[1680px] px-5 sm:px-8 lg:px-12 2xl:px-16', className)}>{children}</div>;
}
