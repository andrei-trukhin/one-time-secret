import React from 'react';
import { cn } from '../utils/cn';
import { Text } from '../Text/Text';
import {innerSpacing} from '../tokens';

export interface UnorderedListProps extends React.HTMLAttributes<HTMLUListElement> {
  ref?: React.Ref<HTMLUListElement>;
}

export interface OrderedListProps extends React.HTMLAttributes<HTMLOListElement> {
  ref?: React.Ref<HTMLOListElement>;
}

export interface ListItemProps extends React.LiHTMLAttributes<HTMLLIElement> {
  ref?: React.Ref<HTMLLIElement>;
}

export const UnorderedList = ({ className, ref, children, ...props }: UnorderedListProps) => (
  <ul
    ref={ref}
    className={cn('list-disc pl-5', className)}
    {...props}
  >
    {children}
  </ul>
);

UnorderedList.displayName = 'UnorderedList';

export const OrderedList = ({ className, ref, children, ...props }: OrderedListProps) => (
  <ol
    ref={ref}
    className={cn('list-decimal pl-5', className)}
    {...props}
  >
    {children}
  </ol>
);

OrderedList.displayName = 'OrderedList';

export const ListItem = ({ className, ref, children, ...props }: ListItemProps) => (
  <li ref={ref} className={cn(innerSpacing.xs, className)} {...props}>
    <Text as="span">{children}</Text>
  </li>
);

ListItem.displayName = 'ListItem';
