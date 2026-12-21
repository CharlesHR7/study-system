import type { Hf1MediaEntry } from '../hf1Media';

export const PART_C: Record<string, Hf1MediaEntry> = {
  // ——— Module 6 ———
  '6.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Recency', lines: ['At least 6 months of maintenance activity', 'Within the preceding 24 months'] },
        { title: 'Maintenance activity', lines: ['Performing or supervising maintenance', 'Or equivalent inspection / technical management'] },
        { title: 'Exercise of privileges', lines: ['Using the licence — above all, signing a release', 'Distinct from merely holding the licence'] },
        { title: 'Rolling window', lines: ['The 24 months counted back from the act', 'Not a fixed calendar period'] },
      ],
    },
  },
  '6.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Validity', lines: ['The AME licence is issued for five years'] },
        { title: 'Renewal', lines: ['Application to Transport Canada', 'Fee + evidence of recency'] },
        { title: 'Aviation Document Booklet', lines: ['Carries the licence', 'Has its own separate validity cycle'] },
        { title: 'Lapsed licence', lines: ['Past its validity — privileges not exercised', 'Until renewed or reissued'] },
      ],
    },
  },
  '6.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Type training', lines: ['Approved training on a specific type', 'Successfully completed before certifying on it'] },
        { title: 'ACA', lines: ['Aircraft Certification Authority — granted by the AMO', 'Not a Transport Canada rating'] },
        { title: 'Rating', lines: ['The licence privilege issued by Transport Canada', 'Such as M or E'] },
        { title: 'Scope', lines: ['The types and work an authorization covers', 'Outside the scope = no authority'] },
      ],
    },
  },
  '6.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Lapse', lines: ['Privileges lost through expiry or recency', 'No accusation of wrongdoing'] },
        { title: 'Suspension', lines: ['Regulatory act under the Aeronautics Act', 'Privileges withdrawn for cause'] },
        { title: 'Immediate threat to safety', lines: ['Ground for immediate suspension', 'Before the ordinary process runs'] },
        { title: 'Reinstatement', lines: ['Privileges return when the conditions return', 'Not before'] },
      ],
    },
  },
  // ——— Module 7 ———
  '7.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Part V', lines: ['The airworthiness part of the CARs', 'Design · manufacture · flight authority · export · maintenance · AMOs'] },
        { title: 'Airworthiness Manual', lines: ['500-series chapters hold the design standards', 'Applied under Subpart 521'] },
        { title: 'Flight authority', lines: ['Subpart 507 — the certificate', 'Permitting a specific aircraft to fly'] },
        { title: 'Approved data', lines: ['The only basis for airworthy', 'Modifications and repairs'] },
      ],
    },
  },
  '7.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Type certificate', lines: ['The type design meets the standards', 'And is approved'] },
        { title: 'STC', lines: ['Supplemental Type Certificate', 'Approval of a change to a type design'] },
        { title: 'PDA', lines: ['Part Design Approval', 'Approval of a replacement part design'] },
        { title: 'RDA', lines: ['Repair Design Approval', 'Approval of a repair design'] },
      ],
    },
  },
  '7.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Airworthiness Directive', lines: ['Mandatory instruction — issued or adopted by TC', 'Corrects an unsafe condition'] },
        { title: 'CAR 605.84', lines: ['No take-off without compliance', 'With the applicable ADs'] },
        { title: 'State of design', lines: ['Holds the design approval', 'Its ADs are adopted for foreign products'] },
        { title: 'Repetitive AD', lines: ['Recurring action at a stated interval', 'Until a terminating action is done'] },
      ],
    },
  },
  '7.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'SDR', lines: ['Service Difficulty Report to Transport Canada', 'Failures, malfunctions, defects with safety implications'] },
        { title: 'Three-day rule', lines: ['Report within three days', 'After discovery'] },
        { title: 'Continuing airworthiness', lines: ['Service experience keeps the design safe', 'Feeds ADs and design corrections'] },
      ],
    },
  },
  // ——— Module 8 ———
  '8.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Standard 571.11', lines: ['Defines who may perform maintenance'] },
        { title: 'Elementary work', lines: ['Standard 625, Appendix A — not maintenance', 'Owner or pilot · journey log · no release'] },
        { title: 'Specialized maintenance', lines: ['Standard 571, Appendix A — e.g. structural welding, NDT', 'Only persons / organizations approved for it'] },
        { title: 'Maintenance release', lines: ['Certifies work done to the standards', 'Of airworthiness'] },
      ],
    },
  },
  // 8.2 — no media entry: this lesson carries a photograph.
  '8.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Standard 571.06', lines: ['Governs modifications and repairs', 'And the data each class requires'] },
        { title: 'Major', lines: ['Appreciably affects airworthiness qualities', 'Requires approved data'] },
        { title: 'Minor', lines: ['Work that is not major', 'May use specified data, within limits'] },
        { title: 'Specified data', lines: ['Accepted by the standard for minor work', 'Manufacturer instructions · recognized techniques'] },
      ],
    },
  },
  '8.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Release certificates', lines: ['TC Form One · FAA 8130-3 · EASA Form 1', 'The part’s pedigree'] },
        { title: 'Traceability', lines: ['Documented chain: source, status, history'] },
        { title: 'Borrowed part', lines: ['From another aircraft of the same type', 'Recorded — until the definitive part arrives'] },
        { title: 'Life-limited part', lines: ['Finite approved life', 'Complete history required — no history, no flight'] },
      ],
    },
  },
};
