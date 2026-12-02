import { ScanSearch } from 'lucide-react';
import { EmptyState } from '../components/ui/Feedback';

export const SecurityScan = () => (
  <EmptyState icon={ScanSearch} title="Security Scan" text="This tool is not part of the token creation release yet. Creating a token does not include an audit." />
);
