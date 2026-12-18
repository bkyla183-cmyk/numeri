import { stage2CalculatorSpecs } from '../src/data/calculatorRegistry/stage2/index.ts';
import { synthesizeSeedsForStage } from './domain-narrative-engine.ts';
import { writeStageArtifacts } from './stage-builder-utils.ts';

const stage2Seeds = synthesizeSeedsForStage(stage2CalculatorSpecs);
writeStageArtifacts(2, stage2Seeds, stage2CalculatorSpecs, {
  baselineCount: 1000,
  preserveLimit: 1000,
});
