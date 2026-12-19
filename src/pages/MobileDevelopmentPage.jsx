import ServiceDetail from '@/components/ServiceDetail';

const MobileDevelopmentPage = () => (
  <ServiceDetail
    eyebrow="Service — 02"
    title="Mobile apps people"
    accentWord="keep."
    lede="iOS and Android apps engineered for retention — fast cold starts, honest offline behavior, and store submissions handled end-to-end."
    meta={['iOS + Android', 'React Native / Flutter', 'Store submission handled', 'Offline-first']}
    canonical="https://partners.com/mobile-development"
    offerings={[
      { title: 'Consumer apps', desc: 'Social, fitness, fintech and lifestyle apps with the polish users rate five stars.' },
      { title: 'Business apps', desc: 'Field ops, CRM companions and internal tooling your team carries in their pocket.' },
      { title: 'Cross-platform builds', desc: 'One codebase, both stores — React Native or Flutter chosen on merit, not fashion.' },
      { title: 'App Store optimization', desc: 'Screenshots, metadata and listing strategy that improve discoverability and conversion.' },
      { title: 'Push, offline & sync', desc: 'Reliable notifications, local-first data and conflict-safe sync across devices.' },
      { title: 'Analytics & stability', desc: 'Crash reporting, funnels and performance monitoring baked in from day one.' },
    ]}
    stack={['React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'GraphQL', 'HealthKit', 'Maps SDKs']}
    outcomes={[
      'Published on both app stores',
      'Sub-2s cold start on mid-range devices',
      'Crash-free rate above 99.5%',
      'In-app analytics and funnels live',
      'Release pipeline for weekly updates',
    ]}
  />
);

export default MobileDevelopmentPage;
