Thanks for contributing! This doc covers how you can help.

## Contents
* [Pull request guidelines](#pull-request-guidelines)
* [AI usage guidelines](#ai-usage-guidelines)

## Pull request guidelines
When submitting a pull request (PR), please apply these guidelines:

1. **[Do not submit AI-generated code](#ai-usage-guidelines).**

2. Make each PR a single cohesive intent.  
   If you want to refactor or contribute multiple separate changes, submit a separate PR for each step. That makes it
   much easier to review and release changes, and reduces the chance your PR gets stuck in review limbo.

3. Concisely describe the changes in the PR title and body.
   * The PR title is usually a single phrase in imperative form, like "Add accounteligibility event for Commons POTY 2030".
   * The PR body has any other info relevant to understand the changes (e.g. what you changed, why, and how you tested
     the changes).

Once it's accepted, the PR will usually be squashed into one commit (based on the PR title and description). You can
freely make changes in the PR branch before that; the merged commit will only have the final result.

## AI usage guidelines
Unfortunately **PRs containing AI-generated code or content can't be accepted**, because the code in this repo is
released under an open-source license. The legality of licensing AI-generated content is still unproven.

You can use AI as a tool during development, but what you submit must be your own work:
* You must review and rewrite any AI output until it's effectively your own code. A PR which submits AI output as-is
  (even if you reviewed it) can't be accepted.
* You're fully responsible for understanding and testing all code you contribute. Don't contribute code you don't
  understand.
* Don't include `Co-authored-by` trailers which mention an AI, since AI-generated contributions aren't accepted.
