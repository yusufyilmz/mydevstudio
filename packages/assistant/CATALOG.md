<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->

# @internal/assistant catalog

<!-- BEGIN:catalog-lookup -->
Search by exact export name or keyword from the repository root.

```sh
pnpm --silent lookup "MessageProcessor" --package @internal/assistant --limit 2
```

Pass a result ID as the next query for details. See [lookup options](../../public-packages/devtools/README.md#token-bounded-repository-lookup).

See [package.json](package.json) for exports, scripts and dependencies.
<!-- END:catalog-lookup -->

Use `@internal/assistant/chat/ui` for visitor chat and the home launcher, `@internal/assistant/studio/ui` for private editing and `@internal/assistant/companion/ui` for guided launchers. The [source map](README.md) lists the model, CV and PDF workflows.

Visitor requests use published portfolio context. Studio proposals are reviewed before saving. Apps supply verified identity and environment settings. The browser stream entry point is `@internal/assistant/stream-client`.

<!-- BEGIN:catalog-exports -->

## Exports

| Name          | Description                                                               | Import                | Also exports                                                                                                                                                                                                                                                                                                                                                                                                                   | Source                |
| ------------- | ------------------------------------------------------------------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- |
| CvImportModel | Independent of the public portfolio chatbot and its conversation/history. | `@internal/assistant` | `MessageProcessor`, `PortfolioChatModel`, `PortfolioEditModel`, `assessJobMatches`, `createCVModel`, `cvWelcomeMessage`, `failureMessage`, `formatAllCV`, `formatters`, `goodbyeMessage`, `greetingMessage`, `notMeaningfulMessage`, `outOfTopicMessage`, `prepareJobApplication`, `processErrorMessage`, `proposeInterviewPrep`, `referralFinishMessage`, `referralWelcomeMessage`, `simpleResponseMessage`, `unknownMessage` | [Entry](src/index.ts) |

### Chat

| Name                    | Description | Import                              | Also exports                                                                                                    | Source                                      |
| ----------------------- | ----------- | ----------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------- |
| ChatSection             |             | `@internal/assistant/chat/ui`       | `HomeChatLauncher`, `PortfolioChat`, `PortfolioVisitorChat`, `PremiumWidget`, `PremiumWidgetView`, `PublicChat` | [Entry](src/chat/ui/index.ts)               |
| createMainPortfolioChat |             | `@internal/assistant/chat`          | `createPremiumPortfolioChat`, `portfolioChatInput`, `premiumChatInput`                                          | [Entry](src/chat/index.ts)                  |
| streamPortfolioAnswer   |             | `@internal/assistant/stream-client` |                                                                                                                 | [Entry](src/chat/state/portfolio-stream.ts) |

### Companion

| Name                     | Description                                               | Import                             | Also exports                                                                                                                                                                                         | Source                             |
| ------------------------ | --------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------- |
| accountPreferenceSession | The signed-in account's companion settings for this page. | `@internal/assistant/companion`    | `companionStorage`, `fitnessCompanionFeatures`, `fitnessGuide`, `portfolioGuide`, `portfolioVisitorFeatures`, `studioCompanionFeatures`, `studioEditorGuide`, `studioHomeGuide`, `studioPublicGuide` | [Entry](src/companion/index.ts)    |
| FitnessCompanion         |                                                           | `@internal/assistant/companion/ui` | `GuidedCompanion`, `StudioCompanion`                                                                                                                                                                 | [Entry](src/companion/ui/index.ts) |

### Cv

| Name             | Description | Import                            | Also exports                                                                        | Source                               |
| ---------------- | ----------- | --------------------------------- | ----------------------------------------------------------------------------------- | ------------------------------------ |
| createCvData     |             | `@internal/assistant/cv`          | `createCvDefinition`, `createCvResponse`, `cvHelpers`, `orderCvContent`, `renderCv` | [Entry](src/cv/index.ts)             |
| createCvResponse |             | `@internal/assistant/cv-response` |                                                                                     | [Entry](src/cv/pdf/cv-response.ts)   |
| default          |             | `@internal/assistant/cv.hbs`      |                                                                                     | [Entry](src/cv/pdf/cv-template.d.ts) |

### Fitness

| Name             | Description | Import                                | Also exports                                                                | Source                                  |
| ---------------- | ----------- | ------------------------------------- | --------------------------------------------------------------------------- | --------------------------------------- |
| assistantContext |             | `@internal/assistant/fitness`         | `canSuggestSubtasks`, `planTasks`, `proposeFitnessChange`, `reminderTarget` | [Entry](src/fitness/index.ts)           |
| assistantContext |             | `@internal/assistant/fitness-context` | `canSuggestSubtasks`, `planTasks`, `reminderTarget`                         | [Entry](src/fitness/fitness-context.ts) |

### Jobs

| Name             | Description | Import                     | Also exports                                    | Source                     |
| ---------------- | ----------- | -------------------------- | ----------------------------------------------- | -------------------------- |
| assessJobMatches |             | `@internal/assistant/jobs` | `prepareJobApplication`, `proposeInterviewPrep` | [Entry](src/jobs/index.ts) |

### Mocks

| Name        | Description | Import                                  | Also exports | Source                                      |
| ----------- | ----------- | --------------------------------------- | ------------ | ------------------------------------------- |
| extractedCv |             | `@internal/assistant/cv-import-fixture` |              | [Entry](src/__mocks__/cv-import-fixture.ts) |

### Studio

| Name                    | Description | Import                                   | Also exports                                                                                                                                        | Source                                    |
| ----------------------- | ----------- | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- |
| AiAssistantEditor       |             | `@internal/assistant/studio/ui`          | `AiProfileEditor`, `AssistantActionsProvider`, `StudioChat`, `useAssistantActions`                                                                  | [Entry](src/studio/ui/index.ts)           |
| generatePageForgeRecipe |             | `@internal/assistant/pageforge-recipe`   | `pageRecipeBriefLimit`                                                                                                                              | [Entry](src/studio/pageforge-recipe.ts)   |
| PageForgeProposalModel  |             | `@internal/assistant/studio`             | `PortfolioEditModel`, `answerStudioQuestion`, `buildPageForgeSiteProposal`, `editPageForgeSectionCopy`, `focusedWriting`, `studioAgentInstructions` | [Entry](src/studio/index.ts)              |
| PageForgeProposalModel  |             | `@internal/assistant/pageforge-proposal` | `buildPageForgeSiteProposal`, `editPageForgeSectionCopy`                                                                                            | [Entry](src/studio/pageforge-proposal.ts) |

<!-- END:catalog-exports -->
