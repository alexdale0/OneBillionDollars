const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0
});

export const BASE_CHUNK_VALUE = 100_000;
export const BASE_CHUNK_LABEL = formatter.format(BASE_CHUNK_VALUE);

const buildRow = () => Array.from({ length: 10 }, () => BASE_CHUNK_LABEL).join(' ');
const buildBlock = () => Array.from({ length: 10 }, buildRow).join('\n');
const buildChunk = () => Array.from({ length: 10 }, buildBlock).join('\n\n');
const buildBillion = () => Array.from({ length: 10 }, buildChunk).join('\n\n\n');

const CONTENT_PIPELINE = [BASE_CHUNK_LABEL, buildRow(), buildBlock(), buildChunk(), buildBillion()];

export interface StepDefinition {
  id: string;
  title: string;
  description: string;
  milestone: string;
  content: string;
  totalValue: number;
  chunkCount: number;
  blankLineSeparators: number;
}

const stepBlueprints: Array<Omit<StepDefinition, 'content' | 'totalValue' | 'chunkCount' | 'blankLineSeparators'>> = [
  {
    id: '100k',
    title: 'Start with $100,000',
    description: 'One chunk on its own. This is the seed amount Reckful used.',
    milestone: formatter.format(BASE_CHUNK_VALUE)
  },
  {
    id: '1m',
    title: 'Copy across to reach $1 Million',
    description: 'Paste $100,000 ten times in a single row. 10 x $100,000 = $1,000,000.',
    milestone: formatter.format(BASE_CHUNK_VALUE * 10)
  },
  {
    id: '10m',
    title: 'Stack rows to reach $10 Million',
    description: 'Copy that row downward ten times. 10 rows of $1,000,000 each.',
    milestone: formatter.format(BASE_CHUNK_VALUE * 100)
  },
  {
    id: '100m',
    title: 'Group blocks for $100 Million',
    description: 'Copy the 10-row block ten times with a blank line between each block.',
    milestone: formatter.format(BASE_CHUNK_VALUE * 1_000)
  },
  {
    id: '1b',
    title: 'Repeat blocks to reach $1 Billion',
    description: 'Repeat the $100M chunk ten times. Now you have 10,000 copies of $100,000.',
    milestone: formatter.format(BASE_CHUNK_VALUE * 10_000)
  }
];

export const STEP_SEQUENCE: StepDefinition[] = stepBlueprints.map((blueprint, index) => {
  const content = CONTENT_PIPELINE[index];
  const chunkCount = Math.pow(10, index);
  const totalValue = BASE_CHUNK_VALUE * chunkCount;
  const blankLineSeparators = (content.match(/\n\n+/g) ?? []).length;

  return {
    ...blueprint,
    content,
    totalValue,
    chunkCount,
    blankLineSeparators
  };
});

export const formatMoney = (value: number) => formatter.format(value);
