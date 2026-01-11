import { tplTokenMetadata } from '@trezoaplex-foundation/tpl-token-metadata';
import { UmiPlugin } from '@trezoaplex-foundation/umi';
import {
  addressGateGuardManifest,
  allowListGuardManifest,
  allocationGuardManifest,
  botTaxGuardManifest,
  defaultCandyGuardNames,
  endDateGuardManifest,
  freezeSolPaymentGuardManifest,
  freezeTokenPaymentGuardManifest,
  gatekeeperGuardManifest,
  mintLimitGuardManifest,
  nftBurnGuardManifest,
  nftGateGuardManifest,
  nftPaymentGuardManifest,
  programGateGuardManifest,
  redeemedAmountGuardManifest,
  solPaymentGuardManifest,
  startDateGuardManifest,
  thirdPartySignerGuardManifest,
  token2022PaymentGuardManifest,
  tokenBurnGuardManifest,
  tokenGateGuardManifest,
  tokenPaymentGuardManifest,
  solFixedFeeGuardManifest,
  nftMintLimitGuardManifest,
  editionGuardManifest,
  assetPaymentGuardManifest,
  assetBurnGuardManifest,
  assetMintLimitGuardManifest,
  assetBurnMultiGuardManifest,
  assetPaymentMultiGuardManifest,
  assetGateGuardManifest,
  vanityMintGuardManifest,
} from './defaultGuards';
import {
  createMplCoreCandyGuardProgram,
  createMplCoreCandyMachineCoreProgram,
} from './generated';
import {
  CandyGuardProgram,
  DefaultGuardRepository,
  GuardRepository,
} from './guards';
import {
  createCivicGatewayProgram,
  createMplTokenAuthRulesProgram,
} from './programs';

export const tplCandyMachine = (): UmiPlugin => ({
  install(umi) {
    umi.use(tplTokenMetadata());

    // Programs.
    umi.programs.add(createMplCoreCandyMachineCoreProgram(), false);
    umi.programs.add(
      {
        ...createMplCoreCandyGuardProgram(),
        availableGuards: defaultCandyGuardNames,
      } as CandyGuardProgram,
      false
    );
    umi.programs.add(createCivicGatewayProgram(), false);
    umi.programs.add(createMplTokenAuthRulesProgram(), false);

    // Default Guards.
    umi.coreGuards = new DefaultGuardRepository();
    umi.coreGuards.add(
      botTaxGuardManifest,
      solPaymentGuardManifest,
      tokenPaymentGuardManifest,
      startDateGuardManifest,
      thirdPartySignerGuardManifest,
      tokenGateGuardManifest,
      gatekeeperGuardManifest,
      endDateGuardManifest,
      allowListGuardManifest,
      mintLimitGuardManifest,
      nftPaymentGuardManifest,
      redeemedAmountGuardManifest,
      addressGateGuardManifest,
      nftGateGuardManifest,
      nftBurnGuardManifest,
      tokenBurnGuardManifest,
      freezeSolPaymentGuardManifest,
      freezeTokenPaymentGuardManifest,
      programGateGuardManifest,
      allocationGuardManifest,
      token2022PaymentGuardManifest,
      solFixedFeeGuardManifest,
      nftMintLimitGuardManifest,
      editionGuardManifest,
      assetPaymentGuardManifest,
      assetBurnGuardManifest,
      assetMintLimitGuardManifest,
      assetBurnMultiGuardManifest,
      assetPaymentMultiGuardManifest,
      assetGateGuardManifest,
      vanityMintGuardManifest
    );
  },
});

declare module '@trezoaplex-foundation/umi' {
  interface Umi {
    coreGuards: GuardRepository;
  }
}
