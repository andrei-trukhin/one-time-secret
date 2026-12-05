import React from 'react';
import {cn} from '../utils/cn';
import {blockSpacing, borderTokens, colorTokens, edgeSpacing} from '../tokens';
import {Text} from '../Text/Text';

export interface TableProps extends React.HTMLAttributes<HTMLTableElement> {
  ref?: React.Ref<HTMLTableElement>;
}

export interface TableHeadProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  ref?: React.Ref<HTMLTableSectionElement>;
}

export interface TableBodyProps extends React.HTMLAttributes<HTMLTableSectionElement> {
  ref?: React.Ref<HTMLTableSectionElement>;
}

export interface TableRowProps extends React.HTMLAttributes<HTMLTableRowElement> {
  ref?: React.Ref<HTMLTableRowElement>;
}

export interface TableHeaderProps extends React.ThHTMLAttributes<HTMLTableCellElement> {
  ref?: React.Ref<HTMLTableCellElement>;
}

export interface TableCellProps extends React.TdHTMLAttributes<HTMLTableCellElement> {
  ref?: React.Ref<HTMLTableCellElement>;
}

export const Table = ({ className, ref, children, ...props }: TableProps) => (
  <div className={cn('overflow-x-auto')}>
      <table
          ref={ref}
          className={cn(
              'w-full border-collapse',
              borderTokens.width,
              colorTokens.neutral.border,
              className
          )}
          {...props}
      >
          {children}
      </table>
  </div>
);

Table.displayName = 'Table';

export const TableHead = ({ className, ref, children, ...props }: TableHeadProps) => (
  <thead ref={ref} className={cn('w-full', className)} {...props}>
    {children}
  </thead>
);

TableHead.displayName = 'TableHead';

export const TableBody = ({ className, ref, children, ...props }: TableBodyProps) => (
    <tbody ref={ref} className={cn('w-full', blockSpacing.md, className)} {...props}>
    {children}
  </tbody>
);

TableBody.displayName = 'TableBody';

export const TableRow = ({ className, ref, children, ...props }: TableRowProps) => (
  <tr
    ref={ref}
    className={cn(borderTokens.width, 'border-b', colorTokens.neutral.border, className)}
    {...props}
  >
    {children}
  </tr>
);

TableRow.displayName = 'TableRow';

export const TableHeader = ({ className, ref, children, ...props }: TableHeaderProps) => (
  <th
    ref={ref}
    className={cn(
        'w-fit',
        edgeSpacing.sm,
        'py-2',
        'text-left',
        'mx-5',
        'bg-secondary-400',
        borderTokens.width,
        colorTokens.neutral.border,
        className,
    )}
    {...props}
  >
      <Text as="span" size="base" weight="bold">{children}</Text>
  </th>
);

TableHeader.displayName = 'TableHeader';

export const TableCell = ({ className, ref, children, ...props }: TableCellProps) => (
  <td
    ref={ref}
    className={cn(
      'px-4 py-2',
      borderTokens.width,
      colorTokens.neutral.border,
      className,
    )}
    {...props}
  >
    <Text as="span">{children}</Text>
  </td>
);

TableCell.displayName = 'TableCell';
