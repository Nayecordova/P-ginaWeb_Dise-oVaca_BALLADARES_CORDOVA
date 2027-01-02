import { Chip } from '../../atoms/Chip/Chip';

export function MemberChip({ name }: { name: string }) {
  return <Chip>{name}</Chip>;
}
