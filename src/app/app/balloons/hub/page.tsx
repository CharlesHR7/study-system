import BregsStudy from '../BregsStudy';

// The Balloons Study Hub IS the BREGS study experience: the Balloons home
// "Open Study Hub" card links here, so this route renders the study page
// directly. (It previously redirected to /app/balloons, which made the
// button loop back to the page the user was already on.)
export default function BalloonsHubPage() {
  return <BregsStudy />;
}
