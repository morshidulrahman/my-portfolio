import { Btn, Tag } from '@/components/Bits';

export default function NotFound() {
  return <div className="page wrap"><Tag>404</Tag><h1 className="huge">Not here</h1><p className="lead">This page moved or never existed.</p><Btn href="/">Back to the index</Btn></div>;
}
