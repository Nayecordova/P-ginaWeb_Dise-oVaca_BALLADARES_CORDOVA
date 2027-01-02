import type { LabelHTMLAttributes } from 'react';
import './Label.scss';

export function Label(props: LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className="label" {...props} />;
}
