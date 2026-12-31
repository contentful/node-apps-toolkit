# [5.0.0](https://github.com/contentful/node-apps-toolkit/compare/v4.1.0...v5.0.0) (2026-12-31)


### Bug Fixes

* cache app access tokens for their lifetime, not milliseconds ([#897](https://github.com/contentful/node-apps-toolkit/issues/897)) ([18ec94c](https://github.com/contentful/node-apps-toolkit/commit/18ec94c97a35a4ae598f7976050a3a8744fdf5e2)), closes [#736](https://github.com/contentful/node-apps-toolkit/issues/736)


* chore!: [AIS-1429] hold new dependency releases for 2 days (#888) ([62eea4e](https://github.com/contentful/node-apps-toolkit/commit/62eea4ed156e141b770b69e91a8ceb8755883861)), closes [#888](https://github.com/contentful/node-apps-toolkit/issues/888)


### BREAKING CHANGES

* Node versions older than 24.22.2 are no longer supported.
Consumers on Node 20 or 22 must upgrade.

Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>

# [4.1.0](https://github.com/contentful/node-apps-toolkit/compare/v4.0.1...v4.1.0) (2026-09-09)


### Features

* add shared App Action and Function manifest validation ([#859](https://github.com/contentful/node-apps-toolkit/issues/859)) ([9c20cf8](https://github.com/contentful/node-apps-toolkit/commit/9c20cf8ada49a7a5e7645aa060c3e0884a1a60cd))

## [4.0.1](https://github.com/contentful/node-apps-toolkit/compare/v4.0.0...v4.0.1) (2026-06-24)


### Bug Fixes

* bump form-data to 4.0.6 to clear CVE-2025-7783 [EXT-7482] ([#835](https://github.com/contentful/node-apps-toolkit/issues/835)) ([14def8a](https://github.com/contentful/node-apps-toolkit/commit/14def8a31f157a2d3164a8e5876e116cbf8577b6))

# [4.0.0](https://github.com/contentful/node-apps-toolkit/compare/v3.16.1...v4.0.0) (2026-05-18)


### Features

* upgrade contentful-management to v12 ([#823](https://github.com/contentful/node-apps-toolkit/issues/823)) ([0da1c84](https://github.com/contentful/node-apps-toolkit/commit/0da1c849b8c32205d65963a83745cb871ee8df2e)), closes [#822](https://github.com/contentful/node-apps-toolkit/issues/822)


### BREAKING CHANGES

* Minimum Node.js version is now 20. Node 18 is no longer supported.

* fix: correct export map path for requests/typings subpath

The ESM import path had a typo ("./lib/requests//typingsindex.mjs")
that broke the ./requests/typings subpath export.

## [3.16.1](https://github.com/contentful/node-apps-toolkit/compare/v3.16.0...v3.16.1) (2026-03-24)


### Bug Fixes

* prevent timing attacks with `===` [ES-71] ([#819](https://github.com/contentful/node-apps-toolkit/issues/819)) ([d3503cb](https://github.com/contentful/node-apps-toolkit/commit/d3503cb568086b898646b3b2b1881e894e8ec82c))

# [3.16.0](https://github.com/contentful/node-apps-toolkit/compare/v3.15.0...v3.16.0) (2026-01-28)


### Bug Fixes

* contentful/node-apps-toolkit.git-denied-to-github-actions-bot ([#813](https://github.com/contentful/node-apps-toolkit/issues/813)) ([ec9d202](https://github.com/contentful/node-apps-toolkit/commit/ec9d202bf398da99c7cededd6882ae8d633cc42e))
* remove vault steps so that the build can pass with new vault  setup ([#815](https://github.com/contentful/node-apps-toolkit/issues/815)) ([5fef6b8](https://github.com/contentful/node-apps-toolkit/commit/5fef6b80aa455f3ccf8bfeb4a3bdb39fc1854b8d))
* semantic-release GH policy ([#814](https://github.com/contentful/node-apps-toolkit/issues/814)) ([0f60359](https://github.com/contentful/node-apps-toolkit/commit/0f6035956d07bffd20fb2b325f86d29d217aecad))


### Features

* [ARC-708] add referencingEntryId to resources types release ([#812](https://github.com/contentful/node-apps-toolkit/issues/812)) ([ccb67f5](https://github.com/contentful/node-apps-toolkit/commit/ccb67f5291ab237b80a06f1775333568aa35a2d2))

# [3.15.0](https://github.com/contentful/node-apps-toolkit/compare/v3.14.1...v3.15.0) (2025-10-06)


### Features

* additional types in function context for native external reference in CDA ([#782](https://github.com/contentful/node-apps-toolkit/issues/782)) ([e4bcd16](https://github.com/contentful/node-apps-toolkit/commit/e4bcd16bdb6540f2b4b7147789a7bbaa9b38f784))

## [3.14.1](https://github.com/contentful/node-apps-toolkit/compare/v3.14.0...v3.14.1) (2025-10-06)


### Reverts

* Revert "feat[CNX-271]: adding additional types in context required for NER in…" (#781) ([d1940d9](https://github.com/contentful/node-apps-toolkit/commit/d1940d96b45d6fe9e5e2f6f094280911106752af)), closes [#781](https://github.com/contentful/node-apps-toolkit/issues/781)

# [3.14.0](https://github.com/contentful/node-apps-toolkit/compare/v3.13.1...v3.14.0) (2025-10-06)


### Features

* remove __dirname, __filename [EXT-6803] ([#779](https://github.com/contentful/node-apps-toolkit/issues/779)) ([753c274](https://github.com/contentful/node-apps-toolkit/commit/753c2747d2296be0c5a6c5d9d3725478def733b7))

## [3.13.1](https://github.com/contentful/node-apps-toolkit/compare/v3.13.0...v3.13.1) (2025-05-28)


### Bug Fixes

* internal fixes [EXT-6372] ([#772](https://github.com/contentful/node-apps-toolkit/issues/772)) ([9aa8701](https://github.com/contentful/node-apps-toolkit/commit/9aa8701379be3e86f5aa71e7b58be5360b3b2055))

# [3.13.0](https://github.com/contentful/node-apps-toolkit/compare/v3.12.0...v3.13.0) (2025-04-01)


### Features

* include cmaClientOptions in FunctionEventContext [EXT-6303] ([#767](https://github.com/contentful/node-apps-toolkit/issues/767)) ([b94fcd4](https://github.com/contentful/node-apps-toolkit/commit/b94fcd48b79166f2b124db56a2f48c4228cd3235))

# [3.12.0](https://github.com/contentful/node-apps-toolkit/compare/v3.11.1...v3.12.0) (2025-03-10)


### Features

* add types for resource type mapping[FUS-177] ([#763](https://github.com/contentful/node-apps-toolkit/issues/763)) ([3d4f8ae](https://github.com/contentful/node-apps-toolkit/commit/3d4f8ae3d60b48eba67aba9660a98a6bd33c737b))

## [3.11.1](https://github.com/contentful/node-apps-toolkit/compare/v3.11.0...v3.11.1) (2025-03-06)


### Bug Fixes

* export all types ([#764](https://github.com/contentful/node-apps-toolkit/issues/764)) ([25608c5](https://github.com/contentful/node-apps-toolkit/commit/25608c5e7504fbff0374c7fcbcb1e439ed1f8c00))

# [3.11.0](https://github.com/contentful/node-apps-toolkit/compare/v3.10.2...v3.11.0) (2025-03-05)


### Bug Fixes

* FunctionTypeEnum member case ([#762](https://github.com/contentful/node-apps-toolkit/issues/762)) ([132b8f7](https://github.com/contentful/node-apps-toolkit/commit/132b8f7258b72eeeee3568c2b8a83c5d9808bf4f))


### Features

* accurate TS types for each App Event payload type ([#761](https://github.com/contentful/node-apps-toolkit/issues/761)) ([f95db67](https://github.com/contentful/node-apps-toolkit/commit/f95db6759b0f1925a86cbf2cdb0f1f3ceeb12ca7))

## [3.10.2](https://github.com/contentful/node-apps-toolkit/compare/v3.10.1...v3.10.2) (2025-01-28)


### Bug Fixes

* allow sub module imports [EXT-6147] ([#756](https://github.com/contentful/node-apps-toolkit/issues/756)) ([55c329e](https://github.com/contentful/node-apps-toolkit/commit/55c329e58a8b4870cb563f6befeba0e94a28a6f4))

## [3.10.1](https://github.com/contentful/node-apps-toolkit/compare/v3.10.0...v3.10.1) (2025-01-15)


### Bug Fixes

* include index.d.cts for stricter tsconfigs [EXT-6121] ([#748](https://github.com/contentful/node-apps-toolkit/issues/748)) ([9f94d0e](https://github.com/contentful/node-apps-toolkit/commit/9f94d0e98b578846d12c0e495acbae6a2e1ffeef))
* update resource.lookup event to match the type in functions-api repo ([#746](https://github.com/contentful/node-apps-toolkit/issues/746)) ([b9d031e](https://github.com/contentful/node-apps-toolkit/commit/b9d031ea346d0f122c5a5185722e77e280c97982))

# [3.10.0](https://github.com/contentful/node-apps-toolkit/compare/v3.9.2...v3.10.0) (2025-01-07)


### Features

* support esm modules [EXT-5853] ([#736](https://github.com/contentful/node-apps-toolkit/issues/736)) ([161ca98](https://github.com/contentful/node-apps-toolkit/commit/161ca98580f0231b4e644ab42f06a374807bd810))

## [3.9.2](https://github.com/contentful/node-apps-toolkit/compare/v3.9.1...v3.9.2) (2024-11-07)


### Bug Fixes

* soc2 vulns [EXT-5902] ([#707](https://github.com/contentful/node-apps-toolkit/issues/707)) ([f8918ae](https://github.com/contentful/node-apps-toolkit/commit/f8918ae3bd018b31a783cd702141842f635869df))

## [3.9.1](https://github.com/contentful/node-apps-toolkit/compare/v3.9.0...v3.9.1) (2024-10-23)


### Bug Fixes

* app action request function event handler type [EXT-5710] ([#706](https://github.com/contentful/node-apps-toolkit/issues/706)) ([e9e7071](https://github.com/contentful/node-apps-toolkit/commit/e9e7071047663d5751915cbb1d3cc10902a14713))

# [3.9.0](https://github.com/contentful/node-apps-toolkit/compare/v3.8.0...v3.9.0) (2024-09-16)


### Features

* more descriptive app action function types [EXT-5711] ([#702](https://github.com/contentful/node-apps-toolkit/issues/702)) ([f16fbb5](https://github.com/contentful/node-apps-toolkit/commit/f16fbb52208b8d50e3bc2db12ee5931f5e0c0a02))

# [3.8.0](https://github.com/contentful/node-apps-toolkit/compare/v3.7.0...v3.8.0) (2024-09-03)


### Features

* add appaction.call to types ([#699](https://github.com/contentful/node-apps-toolkit/issues/699)) ([7ea547d](https://github.com/contentful/node-apps-toolkit/commit/7ea547d5d50cb84c59a74b7d22e4227088e1bcc6))

# [3.7.0](https://github.com/contentful/node-apps-toolkit/compare/v3.6.1...v3.7.0) (2024-08-23)


### Features

* export ExpiredRequestException ([#692](https://github.com/contentful/node-apps-toolkit/issues/692)) ([c4e1390](https://github.com/contentful/node-apps-toolkit/commit/c4e1390356d8c527d1606ae52a62122522188a14))

## [3.6.1](https://github.com/contentful/node-apps-toolkit/compare/v3.6.0...v3.6.1) (2024-08-01)


### Bug Fixes

* MEC-1030 upgrade to cimg/base:current ([#672](https://github.com/contentful/node-apps-toolkit/issues/672)) ([9028a30](https://github.com/contentful/node-apps-toolkit/commit/9028a30452c88c63229635aa6e57cc73fa26f6c9))

# [3.6.0](https://github.com/contentful/node-apps-toolkit/compare/v3.5.0...v3.6.0) (2024-07-31)


### Features

* add types for resource events ([#675](https://github.com/contentful/node-apps-toolkit/issues/675)) ([b8fed5b](https://github.com/contentful/node-apps-toolkit/commit/b8fed5b809cb0562982259fbbb13aad6037386fe))

# [3.5.0](https://github.com/contentful/node-apps-toolkit/compare/v3.4.2...v3.5.0) (2024-07-25)


### Features

* add possible cma client to Function context ([#665](https://github.com/contentful/node-apps-toolkit/issues/665)) ([6513ee0](https://github.com/contentful/node-apps-toolkit/commit/6513ee0beb279af57dca63ab549ed89680e7c07f))

## [3.4.2](https://github.com/contentful/node-apps-toolkit/compare/v3.4.1...v3.4.2) (2024-05-29)


### Bug Fixes

* re-add action for building and publishing docs [] ([#625](https://github.com/contentful/node-apps-toolkit/issues/625)) ([40b89e2](https://github.com/contentful/node-apps-toolkit/commit/40b89e21e549e07849856edee525c91557446631))

## [3.4.1](https://github.com/contentful/node-apps-toolkit/compare/v3.4.0...v3.4.1) (2024-05-06)


### Bug Fixes

* app event function interfaces [EXT-5171] ([#608](https://github.com/contentful/node-apps-toolkit/issues/608)) ([ea8cc4c](https://github.com/contentful/node-apps-toolkit/commit/ea8cc4c2d31c4949cff840b2bb0076852b7c33a4))

# [3.4.0](https://github.com/contentful/node-apps-toolkit/compare/v3.3.0...v3.4.0) (2024-04-09)


### Features

* app event handler and transformation [EXT-5142] ([#594](https://github.com/contentful/node-apps-toolkit/issues/594)) ([7e7298a](https://github.com/contentful/node-apps-toolkit/commit/7e7298a4d9909e4394a86d6903e0eceefb143789))

# [3.3.0](https://github.com/contentful/node-apps-toolkit/compare/v3.2.1...v3.3.0) (2024-03-27)


### Features

* add app event filter type to functions [EXT-5089] ([#566](https://github.com/contentful/node-apps-toolkit/issues/566)) ([f8ea2cb](https://github.com/contentful/node-apps-toolkit/commit/f8ea2cbd4223607c23133c0fe602fa471c33481b))

## [3.2.1](https://github.com/contentful/node-apps-toolkit/compare/v3.2.0...v3.2.1) (2024-03-08)


### Reverts

* Revert "chore(deps-dev): bump typescript from 5.3.3 to 5.4.2 (#558)" (#559) ([53480fc](https://github.com/contentful/node-apps-toolkit/commit/53480fca2fee3e58757d59a247415becc22f8030)), closes [#558](https://github.com/contentful/node-apps-toolkit/issues/558) [#559](https://github.com/contentful/node-apps-toolkit/issues/559)

# [3.2.0](https://github.com/contentful/node-apps-toolkit/compare/v3.1.0...v3.2.0) (2024-03-08)


### Features

* github migration [EXT-5011] ([#553](https://github.com/contentful/node-apps-toolkit/issues/553)) ([c473ad7](https://github.com/contentful/node-apps-toolkit/commit/c473ad7f08de91cee30e81535104b1fd8b48c529))


### Reverts

* Revert "chore(deps-dev): bump typescript from 5.3.3 to 5.4.2 (#555)" (#557) ([7d5388a](https://github.com/contentful/node-apps-toolkit/commit/7d5388a19df69b84a6f32459ebe7b518ea65c427)), closes [#555](https://github.com/contentful/node-apps-toolkit/issues/555) [#557](https://github.com/contentful/node-apps-toolkit/issues/557)

# [3.1.0](https://github.com/contentful/node-apps-toolkit/compare/v3.0.1...v3.1.0) (2024-03-06)


### Features

* github migration [EXT-5011] ([#552](https://github.com/contentful/node-apps-toolkit/issues/552)) ([f38dbc1](https://github.com/contentful/node-apps-toolkit/commit/f38dbc12d3eb737bc69fc9712a622cf26639b3ae))

## [3.0.1](https://github.com/contentful/node-apps-toolkit/compare/v3.0.0...v3.0.1) (2024-02-27)


### Bug Fixes

* use node 20.8.1 for semantic-release [] ([#544](https://github.com/contentful/node-apps-toolkit/issues/544)) ([02f2cf6](https://github.com/contentful/node-apps-toolkit/commit/02f2cf6ebc4af724e56372147ece3f39bcf1dafe))

# [3.0.0](https://github.com/contentful/node-apps-toolkit/compare/v2.8.2...v3.0.0) (2024-01-29)


* BREAKING CHANGE: update typings for Functions (#500) ([fcf4535](https://github.com/contentful/node-apps-toolkit/commit/fcf45356680ab54db0f0ec37e6ccb2711a0514e1)), closes [#500](https://github.com/contentful/node-apps-toolkit/issues/500)


### BREAKING CHANGES

* update typings

* fix: lint

* revert: semantic release package to make the build pass

## [2.8.2](https://github.com/contentful/node-apps-toolkit/compare/v2.8.1...v2.8.2) (2024-01-25)


### Bug Fixes

* revert upgrade of semantic-release [] ([5b73f5c](https://github.com/contentful/node-apps-toolkit/commit/5b73f5c8d1c5ef055818466d73eff6db01345429))

## [2.8.1](https://github.com/contentful/node-apps-toolkit/compare/v2.8.0...v2.8.1) (2023-12-19)


### Bug Fixes

* upgrade to latest contentful-management.js ([#461](https://github.com/contentful/node-apps-toolkit/issues/461)) ([4e25691](https://github.com/contentful/node-apps-toolkit/commit/4e25691aa8156ee72f45806fc7cff2b24f9826e5))

# [2.8.0](https://github.com/contentful/node-apps-toolkit/compare/v2.7.2...v2.8.0) (2023-10-26)


### Bug Fixes

* explicit support for node 18 ([#386](https://github.com/contentful/node-apps-toolkit/issues/386)) ([b861f8a](https://github.com/contentful/node-apps-toolkit/commit/b861f8ae09a05d2257ec67a1e1c087abd6e3ce27))
* trigger new build ([951153d](https://github.com/contentful/node-apps-toolkit/commit/951153d7ae9fe2f307db8df2c1c8a1d3cdf3a0f2))


### Features

* make graphQLOutputType optional ([#402](https://github.com/contentful/node-apps-toolkit/issues/402)) ([b45ec75](https://github.com/contentful/node-apps-toolkit/commit/b45ec753e660add3ee26dd1e56b2849fe1d336bb))

## [2.7.2](https://github.com/contentful/node-apps-toolkit/compare/v2.7.1...v2.7.2) (2023-09-27)


### Bug Fixes

* set node engine >=18 ([#368](https://github.com/contentful/node-apps-toolkit/issues/368)) ([1c36b0d](https://github.com/contentful/node-apps-toolkit/commit/1c36b0dde4afb21df38565ea1f3706528547fffa))

## [2.7.1](https://github.com/contentful/node-apps-toolkit/compare/v2.7.0...v2.7.1) (2023-09-26)


### Bug Fixes

* npm update after node upgrade ([#366](https://github.com/contentful/node-apps-toolkit/issues/366)) ([9269a3e](https://github.com/contentful/node-apps-toolkit/commit/9269a3e40bb68accc45f64bb0c84a77ce8735ec5))
* set repository url to allow CONTRIBUTING.md link to work from npm page ([#354](https://github.com/contentful/node-apps-toolkit/issues/354)) ([a0b7dcc](https://github.com/contentful/node-apps-toolkit/commit/a0b7dcc7b1f0de31c8d84bba2b991559219a7190))

# [2.7.0](https://github.com/contentful/node-apps-toolkit/compare/v2.6.2...v2.7.0) (2023-09-26)


### Features

* export a barrel type to combine all delivery function events ([#365](https://github.com/contentful/node-apps-toolkit/issues/365)) ([1248f73](https://github.com/contentful/node-apps-toolkit/commit/1248f73ee83e9a161ae8919bcaa7019713ad083e))

## [2.6.2](https://github.com/contentful/node-apps-toolkit/compare/v2.6.1...v2.6.2) (2023-09-26)


### Bug Fixes

* clean up types by avoiding enums [MONET-1476] ([#362](https://github.com/contentful/node-apps-toolkit/issues/362)) ([866424e](https://github.com/contentful/node-apps-toolkit/commit/866424ec74659d134f961ec02c1a9c9886337d0b))

## [2.6.1](https://github.com/contentful/node-apps-toolkit/compare/v2.6.0...v2.6.1) (2023-09-21)


### Bug Fixes

* adds uploadHost to appActionCallContext type ([#353](https://github.com/contentful/node-apps-toolkit/issues/353)) ([a918331](https://github.com/contentful/node-apps-toolkit/commit/a918331fdfd8157c98d5c38ff96366919c885683))

# [2.6.0](https://github.com/contentful/node-apps-toolkit/compare/v2.5.2...v2.6.0) (2023-09-21)


### Features

* update AppActionCallContext type to reflect cmaHost ([#351](https://github.com/contentful/node-apps-toolkit/issues/351)) ([1c6a623](https://github.com/contentful/node-apps-toolkit/commit/1c6a6237591339690e608ffcc0a8aa0aa7772ed7))

## [2.5.2](https://github.com/contentful/node-apps-toolkit/compare/v2.5.1...v2.5.2) (2023-09-05)


### Bug Fixes

* export as value and not type ([#338](https://github.com/contentful/node-apps-toolkit/issues/338)) ([eed29ee](https://github.com/contentful/node-apps-toolkit/commit/eed29ee4b7779ce6f8aaff820d2be0db47909e4e))

## [2.5.1](https://github.com/contentful/node-apps-toolkit/compare/v2.5.0...v2.5.1) (2023-09-04)


### Bug Fixes

* export delivery function types ([#337](https://github.com/contentful/node-apps-toolkit/issues/337)) ([bc40693](https://github.com/contentful/node-apps-toolkit/commit/bc406939492303df8fb818f8f48e791df3b8f90f))

# [2.5.0](https://github.com/contentful/node-apps-toolkit/compare/v2.4.0...v2.5.0) (2023-08-29)


### Features

* add CRN to request signature ([#324](https://github.com/contentful/node-apps-toolkit/issues/324)) ([01e9d09](https://github.com/contentful/node-apps-toolkit/commit/01e9d095703491bcb8ad60de41b6a1f3e7bddf3a))

# [2.4.0](https://github.com/contentful/node-apps-toolkit/compare/v2.3.0...v2.4.0) (2023-08-28)


### Features

* update delivery function handler interface ([#327](https://github.com/contentful/node-apps-toolkit/issues/327)) ([c31c30b](https://github.com/contentful/node-apps-toolkit/commit/c31c30b90681b022a0f88dde1b5bfa6b64250e82))

# [2.3.0](https://github.com/contentful/node-apps-toolkit/compare/v2.2.0...v2.3.0) (2023-08-18)


### Features

* add types for deliveryFunction implementation ([#316](https://github.com/contentful/node-apps-toolkit/issues/316)) ([b807a25](https://github.com/contentful/node-apps-toolkit/commit/b807a251d649725ca67d8554c7ac2c9d20ef6c84))

# [2.2.0](https://github.com/contentful/node-apps-toolkit/compare/v2.1.0...v2.2.0) (2023-05-26)


### Features

* add new action call context ([#240](https://github.com/contentful/node-apps-toolkit/issues/240)) ([2fa69ea](https://github.com/contentful/node-apps-toolkit/commit/2fa69ea4949194085c1bade22dee4eb4d969060c))

# [2.1.0](https://github.com/contentful/node-apps-toolkit/compare/v2.0.4...v2.1.0) (2023-02-13)


### Features

* set host from opt [] ([#139](https://github.com/contentful/node-apps-toolkit/issues/139)) ([4353c2b](https://github.com/contentful/node-apps-toolkit/commit/4353c2b66777e7d5f33da563a78f24f1ac3849c7))

## [2.0.4](https://github.com/contentful/node-apps-toolkit/compare/v2.0.3...v2.0.4) (2023-01-23)


### Bug Fixes

* enforce compatible node versions (v14.15+) ([#132](https://github.com/contentful/node-apps-toolkit/issues/132)) ([566a17e](https://github.com/contentful/node-apps-toolkit/commit/566a17e668df669dc955e739fcaa251abfec127a))
* update jsonwebtoken ([#133](https://github.com/contentful/node-apps-toolkit/issues/133)) ([fc24220](https://github.com/contentful/node-apps-toolkit/commit/fc24220b60fa382c85a6bb62fb5de62e4de75a17))

## [2.0.4-next.1](https://github.com/contentful/node-apps-toolkit/compare/v2.0.3...v2.0.4-next.1) (2023-01-23)


### Bug Fixes

* enforce compatible node versions (v14.15+) ([#132](https://github.com/contentful/node-apps-toolkit/issues/132)) ([566a17e](https://github.com/contentful/node-apps-toolkit/commit/566a17e668df669dc955e739fcaa251abfec127a))
* update jsonwebtoken ([#133](https://github.com/contentful/node-apps-toolkit/issues/133)) ([fc24220](https://github.com/contentful/node-apps-toolkit/commit/fc24220b60fa382c85a6bb62fb5de62e4de75a17))

## [2.0.3](https://github.com/contentful/node-apps-toolkit/compare/v2.0.2...v2.0.3) (2022-06-10)


### Bug Fixes

* [] do not export const enums for headers ([#51](https://github.com/contentful/node-apps-toolkit/issues/51)) ([6858557](https://github.com/contentful/node-apps-toolkit/commit/685855743a4bbf00b94067267efb7290ea96f308))

## [2.0.2](https://github.com/contentful/node-apps-toolkit/compare/v2.0.1...v2.0.2) (2022-03-25)


### Bug Fixes

* include spaceId as part of cacheKey ([#43](https://github.com/contentful/node-apps-toolkit/issues/43)) ([92fc4c5](https://github.com/contentful/node-apps-toolkit/commit/92fc4c515e247ae054791922b69f20008b10976e))

## [2.0.1](https://github.com/contentful/node-apps-toolkit/compare/v2.0.0...v2.0.1) (2022-03-11)


### Bug Fixes

* [EXT-3586] add default cache ([#41](https://github.com/contentful/node-apps-toolkit/issues/41)) ([420cdfb](https://github.com/contentful/node-apps-toolkit/commit/420cdfbcd886d454a9298a793877f95eaf60bec7))
