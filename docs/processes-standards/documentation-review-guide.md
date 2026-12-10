---
sidebar_position: 1
title: Technical documentation creation and review guide
description: The process for creating, reviewing, approving, and publishing technical documentation.
---

# Technical documentation creation and review guide

## Document information

| Field | Value |
|---|---|
| **Title** | Technical documentation creation and review guide |
| **Version** | 1.0 |
| **Effective date** | 01-01-2026 |
| **Authored by** | JM |

## Version history

| Version number | Revision date | Changes made | Authors |
|---|---|---|---|
| 1.0 | 01-01-2026 | Initial release | JM |

## Introduction

This guide describes the process for creating, reviewing, and publishing technical documentation at the company. It defines the responsibilities of everyone involved and establishes a consistent workflow, from initial drafting through final approval and publication.

This procedure applies to internal and external technical documentation, including user guides, product documentation, technical specifications, and other technical materials.

## Know your role

Each person involved in the documentation process has a specific role with defined responsibilities.

**Document owner:** Initiates the document and is ultimately responsible for its content.

**Technical writer:** Edits and formats the document, enforces documentation standards, and manages the editorial review process.

**Contributor:** Provides specific content in coordination with the document owner or technical writer. Contributors may include subject matter experts, graphic designers, and members of the legal team.

**Reviewer:** Reviews the document and provides feedback on technical accuracy, clarity, and completeness.

**Approver:** Reviews the final version and provides formal approval before publication.

## Workflow instructions

Unless otherwise indicated, these steps assume that the document owner is performing the actions. The document owner remains accountable for the content, while the technical writer manages the editorial process and ensures compliance with documentation standards.

1. Create a new Google Docs document using the official documentation template:
   1. In Google Drive, go to **New > Google Docs > From a template > Technical documentation template**.
   2. Read the template formatting instructions.
   3. Remove any instructional text from the template before you begin.

2. Save the document in a shared team folder, using the following naming convention:

   `[Company]_[ProductName]_[ProductVersion]_[DocType]_DRAFT`

   For easier document management, store the working draft and published PDF in the same parent folder, under separate subfolders (for example, `/Drafts` and `/Final`).

3. Write the initial draft in Editing mode. Ask any team members contributing at this stage to use the same mode.

4. Invite contributors to provide additional input in Suggesting mode. This allows you to review and accept or reject their contributions individually.

   Make sure all contributors follow the formatting guidelines throughout the document, including those for text, code, figures, tables, captions, and other elements.

5. Initiate the editorial review. When the first draft is ready, notify the technical writer to begin the review.

   **Technical writer:** Review the document for formatting, structure, clarity, consistency, and compliance with documentation standards:
   - Make required changes, such as formatting corrections, spelling fixes, and rephrasing, in Suggesting mode.
   - If any content is unclear, add specific, actionable comments for the document owner or relevant contributors (for example, "Can you clarify this point?" or "Do you mean xxx?").

6. Conduct the technical and stakeholder reviews.

   **Technical writer:** Identify the stakeholders required to review or contribute to specific sections or elements of the document. These may include:
   - Subject matter experts who verify technical accuracy.
   - Graphic designers who prepare or review figures.
   - Legal representatives who review compliance-related content.
   - Other relevant stakeholders.

   Reviewers should provide feedback and proposed text changes in Suggesting mode.

   The review process is iterative and may involve several rounds of revisions between the document owner, contributors, and reviewers. Allow sufficient time for each round of review and revision.

   Make all revisions in Suggesting mode, regardless of who makes them (the document owner, contributors, or technical writer).

7. Review and resolve all suggestions.

   **Document owner and technical writer:** Review all suggestions and finalize the text. The document owner remains responsible for the content, while the technical writer ensures editorial quality and consistency.

   A helpful approach is to address minor spelling and grammar corrections first. Once these are resolved, you can focus on more substantive edits without being distracted by minor issues.

8. Update the document metadata and name the current version.

   **Document owner or technical writer:** Update all fields in the Document information and Version history tables at the top of the document.

   The Version history table tracks changes across document versions. Since we maintain a single working draft for each document, keeping this table up to date is essential.

   Then name the current version in Google Docs version history:
   1. In the top menu bar, go to **File > Version history > See version history**.
   2. In the list of versions, locate the current version at the top. Click the options menu (three dots) and select **Name this version**.
   3. Enter a concise, descriptive name (for example, "User guide version 2.0").

9. Submit the document for final approval.

   **Document owner or technical writer:** Prepare the document and submit it for approval. Approvers include the document owner, the technical writer, and a senior management representative. For external documents, senior management always gives the final approval.
   1. Go to **File > Approvals**.
   2. In the sidebar, click **Make a request**.
   3. Add approvers, set a due date, and include a brief message.
   4. Select **Lock file before sending approval request**.
   5. Click **Send request**.

10. Publish the approved document.

    Download the approved document as a PDF and save it using the following naming convention:

    `[Company]_[ProductName]_[ProductVersion]_[DocType]_v[VersionNumber]_[YYYY-MM-DD].pdf`

11. Distribute the published document to the intended audience (for example, internal teams, customers, or partners) and store it in the appropriate shared folder for future reference.

12. Manage subsequent revisions.

    When an approved document requires updates, start a new version cycle using the existing working draft:
    1. Open the existing draft document.
    2. Update the version metadata:
       1. Go to **File > Version history > See version history**, and name the new version with a clear, descriptive name (for example, "User guide version 2.1").
       2. Update the Document information and Version history tables to reflect the new version number and any relevant details.
    3. Update the document in Suggesting mode as needed.
    4. Follow the standard review process. The document owner and technical writer manage the review cycle, involving contributors and reviewers as needed.
    5. Once the document is finalized, submit the updated version for approval (see Step 9), then follow Steps 10–11 to publish and distribute the updated document.
