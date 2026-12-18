import { stage1CalculatorSpecs } from '../src/data/calculatorRegistry/stage1/index.ts';
import { stage1Seeds } from './stage1-narratives/index.ts';
import { writeStageArtifacts } from './stage-builder-utils.ts';

writeStageArtifacts(1, stage1Seeds, stage1CalculatorSpecs, { baselineCount: 500, preserveLimit: 500 });
