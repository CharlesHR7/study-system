import type { Hf1MediaEntry } from '../hf1Media';

export const PART_B: Record<string, Hf1MediaEntry> = {
  // ——— Module 3 ———
  '3.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Nationality marks', lines: ['Begin "C-" for Canada', 'Show the state the aircraft belongs to'] },
        { title: 'Registration marks', lines: ['The individual identity of one aircraft', 'Displayed with the nationality marks'] },
        { title: 'Identification plate', lines: ['Fixed to the airframe', 'Builder · model · serial number'] },
        { title: 'The Register', lines: ['Canadian Register of Civil Aircraft', 'Registration governed by Subpart 202'] },
      ],
    },
  },
  '3.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Certificate of registration', lines: ['Names aircraft, marks and owner', 'Must be carried on board'] },
        { title: 'Notification duty', lines: ['Tell Transport Canada of changes', 'Address · sale · export · destruction'] },
        { title: 'On a sale', lines: ['The certificate does not transfer automatically', 'New owner registers in his or her own name'] },
      ],
    },
  },
  '3.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Certificate of Airworthiness', lines: ['Conforms to its type design', 'And in condition for safe operation'] },
        { title: 'Special C of A', lines: ['Restricted · provisional · limited', 'Amateur-built and owner-maintenance regimes'] },
        { title: 'Flight permit', lines: ['For a specific purpose', 'Test · ferry · exhibition'] },
        { title: 'Validity', lines: ['Dies if not maintained as required', 'Or on uninspected damage'] },
      ],
    },
  },
  '3.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Leased aircraft', lines: ['Operated by a non-registered owner', 'Under the specific rules of Part II'] },
        { title: 'Amateur-built', lines: ['Special Certificate of Airworthiness', 'Its own inspection regime'] },
        { title: 'Foreign aircraft in Canada', lines: ['Stays with its state of registry', 'Canadian validations only where provided'] },
      ],
    },
  },
  // ——— Module 4 ———
  '4.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Part IV', lines: ['Licenses people', 'Flight crew · controllers · AMEs'] },
        { title: 'Subpart 403', lines: ['The AME licence subpart', 'Ratings, privileges, conditions'] },
        { title: 'Standard 566', lines: ['The detailed licensing standard', 'Knowledge · experience · skill'] },
        { title: 'Maintenance release', lines: ['Signed only by an authorized person', 'ACA / SCA are the organizational routes'] },
      ],
    },
  },
  '4.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'M1 / M2', lines: ['M1: aircraft other than turbojet aeroplanes', 'M2: turbojet aeroplanes and prescribed types'] },
        { title: 'E', lines: ['Electrical and electronic systems', 'The avionics rating'] },
        { title: 'S', lines: ['Structures', 'Sheet metal and composites'] },
        { title: 'B', lines: ['Balloons', 'The lighter-than-air rating'] },
      ],
    },
  },
  '4.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'The privilege', lines: ['Certify maintenance within the rating', 'Sign the maintenance release'] },
        { title: 'Not authorized', lines: ['Work outside the rating', 'Flying the aircraft'] },
        { title: 'Conditions', lines: ['Recency of practice', 'Type training on prescribed types'] },
      ],
    },
  },
  '4.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'No medical', lines: ['No aviation medical examination', 'Fitness is professional, not medical'] },
        { title: 'No delegation', lines: ['The signature is personal', 'Responsibility cannot be transferred'] },
        { title: 'Answerability', lines: ['The licence may be suspended', 'The holder answers to Transport Canada'] },
      ],
    },
  },
  // ——— Module 5 ———
  '5.1': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Age', lines: ['At least 21 years old'] },
        { title: 'Knowledge', lines: ['Transport Canada written examinations'] },
        { title: 'Experience', lines: ['Time in civil aviation maintenance'] },
        { title: 'Skill', lines: ['Demonstrated performance of the tasks', 'All four gates are cumulative'] },
      ],
    },
  },
  '5.2': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: '48 months', lines: ['Experience in civil aviation maintenance', 'With specialty experience in the rating sought'] },
        { title: '70 per cent', lines: ['Of the applicable Appendix A tasks', 'Performed by the applicant'] },
        { title: 'Task record', lines: ['Recorded as the work is done', 'Certified by a licence holder or organization'] },
      ],
    },
  },
  '5.3': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Technical papers', lines: ['Rating-specific examinations', 'The technical knowledge of the rating'] },
        { title: 'REGS', lines: ['The common regulations paper', 'The CARs, for every candidate'] },
        { title: 'TP 12881', lines: ['Study and reference guide', 'Pass mark: 70%'] },
      ],
    },
  },
  '5.4': {
    kind: 'diagram',
    diagram: {
      kind: 'cols',
      cols: [
        { title: 'Application', lines: ['Proof of the four gates to Transport Canada', 'Fee charged under Subpart 104'] },
        { title: 'The booklet', lines: ['Licence issued in the Aviation Document Booklet', 'Ratings carried in the booklet'] },
        { title: 'Additional ratings', lines: ['A new process of requirements', 'Never by seniority alone'] },
      ],
    },
  },
};
