// R681. The accepted runtime and the B program that was played on R679/R680.
// The latter was never merged. Its source recipe is in vitrine-source.mjs.
import {delivery as trial,game as played,manifest as original} from './lockstep-id.mjs';

export const game='4ca9dac5f450dde3999952107202d1bb26536179';
export const manifest='8cb555bb78b4c7f83a86c679ea26bd05a1766c15e327e4bb91d3bdb2b7c3a783';
export const delivery={
  records:'7b842b30aee916eab07f6a1254b54abd66e3def2',
  owner:'b566f1d15f54ceaef8237bc3095864e3d6358a50',
  expectedTree:'9d1df4b9f7939dcd2d9ae6357dbb0a197896ab2c',
  paths:[...trial.paths],blobs:[...trial.blobs]
};
export const current={
  game,tree:delivery.expectedTree,asset:'assets/index-C1p49y7V.js',
  js:'107d6712e5d97feaee1c9adfe3d91ce99cee22efba63c97654603dda7c953f1d',
  html:'ba87ed1c48a2ccc79ba7dff5d75aa112d7faa708f3e55332375a3cbefd1e401d',
  files:135,manifest
};
export const recorded={
  game:played,tree:trial.expectedTree,asset:'assets/index-QtzCS9H6.js',
  js:'81cb1dd009ca6d5f833c15ba8bc0ab8dbf6c717d8d26694a169607b04fd717a2',
  html:'b3ed18fdaf9d39377452fd7ff8c87a48f70ca544a41fa513bf46f18dddde8ce1',
  files:135,manifest:original
};
export const match={
  played:original,proposed:manifest,unchanged:133,
  assets:'f8b420a80e7d4ae9c54f3f77dc93b2d7bdfa8043bed0b7f6ed55723cb3c62026',
  driver:'954dbf377dd0dd192392cc891e6431b481c637c00cc0f12b7620ad07bfb6e844'
};
