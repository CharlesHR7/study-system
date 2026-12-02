import { COMPASS_SHEETS } from '@/lib/compassSheetsIndex';
import CompassSheetsIndexClient from './CompassSheetsIndexClient';

export default function CompassSheetsPage() {
  return <CompassSheetsIndexClient sheets={COMPASS_SHEETS} />;
}
