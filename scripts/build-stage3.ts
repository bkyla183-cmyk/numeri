import { stage3CalculatorSpecs } from '../src/data/calculatorRegistry/stage3/index.ts';
import { synthesizeSeedsForStage } from './domain-narrative-engine.ts';
import { writeStageArtifacts } from './stage-builder-utils.ts';

const stage3Seeds = synthesizeSeedsForStage(stage3CalculatorSpecs);
writeStageArtifacts(3, stage3Seeds, stage3CalculatorSpecs, {
  baselineCount: 2000,
  preserveLimit: 2000,
});
