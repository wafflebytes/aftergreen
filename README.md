[![Aftergreen for Jira. Checkout is back. Where’s my order? Open the interactive recovery canvas.](docs/product/cover.png)](https://aftergreen-jira.vercel.app/)

<p align="center"><strong><a href="https://aftergreen-jira.vercel.app/">Try the live canvas</a> &nbsp; · &nbsp; <a href="https://aftergreen-jira.vercel.app/#before">Follow Maya’s order</a> &nbsp; · &nbsp; <a href="docs/gallery/">View the gallery</a></strong></p>

# Aftergreen for Jira

**Aftergreen helps support and operations teams account for orders caught in a checkout outage.** Bring payment, order, warehouse and support exports into Jira. Open a group on the canvas, trace a decision to the exact source row and send the unresolved question to a teammate.

The interactive sample runs in your browser without a Jira account. For the Forge app, open the [live site](https://aftergreen-jira.vercel.app/) and choose **Add to Jira** as a Jira Cloud site admin.

[Try the case](#try-the-case-in-two-minutes) · [Inside Jira](#inside-jira) · [Technical walkthrough](#what-happens-when-the-evidence-changes) · [Rovo](#what-the-agent-can-actually-do)

## The minute after checkout comes back

<table>
<tr>
<td width="43%"><img src="assets/before.webp" alt="Arjun at his laptop, juggling a payment, order list, warehouse check and support messages"></td>
<td valign="middle">

**9:02** · The incident turns green.

**9:03** · Maya messages support.

> I can see the charge, but I never got an email. Should I order again?

Arjun finds the payment. The order is in a second system. While he checks the warehouse, Maya writes back asking to cancel.

A wrong answer could leave her paying twice. A slow one could let the package leave.

</td>
</tr>
</table>

## Try the case in two minutes

1. Open the [interactive site](https://aftergreen-jira.vercel.app/) and select **Try the canvas**. The initial view is a 10,000-checkout simulation.
2. Select **Sample recovery → New investigation → Try sample exports**. Choose **Review decisions → Open investigation**. You now have seven checkouts to explore.
3. Open **Checkouts** and search for `CK-8041`. Maya has already paid and an order exists. Open the evidence to see the source filenames and line numbers.
4. Close the drawer. Select **7 checkouts → Try a late cancellation → Review decisions**. Look at the preview before applying the update.
5. Choose **Update investigation → Changes → Show 1 affected**. Find the checkout that moved to a support hold.

[![The seven-checkout investigation in Aftergreen, with groups for recovery candidates and blockers](docs/gallery/03-the-canvas.png)](https://aftergreen-jira.vercel.app/#case)

### One changed row, a different answer

| Question | What the files establish | What Arjun can do |
| --- | --- | --- |
| Did Maya pay? | The payment is recorded. | Confirm the charge. |
| Should she order again? | An order already exists. | Tell her she doesn't need to pay twice. |
| Can it be cancelled? | Support received the request. The warehouse has no recorded release. | Hold recovery and ask fulfillment to verify the shipment. |

> “I found your order, Maya. You don’t need to pay again. I’ve flagged your cancellation and I’ll check with the warehouse before I promise we can stop the package.”

<p align="center"><img src="assets/found.webp" width="650" alt="Arjun holds up the receipt and Maya gives him a thumbs up"></p>

## Inside Jira

The project canvas, issue panel, dashboard and Rovo agent bring the same review to different people. The example below is a separate six-checkout follow-up.

<table>
<tr>
<td width="55%" valign="middle">

**Support** can ask which Jira issues are unassigned, pin the search to the canvas and refresh it during the shift.

**Operations** can share evidence on a follow-up. A second editor reviews a specific revision. If the evidence changes, approval must be renewed.

**The next shift** can open the issue panel or dashboard, or ask Aftergreen Recovery in Rovo what’s blocking the issue. The agent checks access before tracing linked work.

**The owner** can dispatch a Jira verification task after approval. Aftergreen rechecks cancellation risk and reconciles an uncertain Jira response before retrying.

</td>
<td><picture><source media="(prefers-color-scheme: dark)" srcset="docs/product/issue-draft-dark.png"><img src="docs/product/issue-draft-light.png" alt="Jira issue panel with six checkout decisions and a request to review the evidence"></picture></td>
</tr>
</table>

<details>
<summary><strong>See the product screens in your GitHub theme</strong></summary>

### Import the records

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/product/import-files-dark.png"><img src="docs/product/import-files-light.png" alt="Choose checkout exports or open Maya's sample investigation"></picture>

### Filter the checkout queue

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/product/checkouts-dark.png"><img src="docs/product/checkouts-light.png" alt="Searchable checkout queue grouped by next decision"></picture>

### Inspect a single checkout

<picture><source media="(prefers-color-scheme: dark)" srcset="docs/product/checkout-drawer-dark.png"><img src="docs/product/checkout-drawer-light.png" alt="Checkout detail with evidence from each source file"></picture>

</details>

## What runs where

| Browser sample | Installed Jira app |
| --- | --- |
| Explore the canvas, load fictional exports, change the support file and inspect the revised queue. | Work in a Jira project, check visible issues, share an investigation and create a verification task with approval. |
| Original CSV files stay in the tab. Closing or refreshing it clears imported investigations. | Sharing saves normalized evidence and review history in Forge for authorized reviewers. Jira prompts may use Atlassian-hosted AI. |
| Payment, order and warehouse actions are simulated. | Jira writes can be real. Aftergreen does not charge cards, place orders or release shipments. |

## Why the canvas keeps the source row

I tried a grid of 100 squares for the seven-checkout example. It looked as though 93 orders had gone missing. For small investigations, each mark now represents one checkout. Open a group to see its members, then open a checkout to see the line behind the decision.

That last click matters. For CK-8041, line 2 of `warehouse.csv` explicitly says `released=false`. For CK-8046, there is no warehouse row. Two rows that disagree would be a third case. Aftergreen keeps them separate. A support agent can say *I found your order* without promising *your parcel hasn't left*.

[![A late cancellation changes the review for CK-8041, with the supporting record alongside the decision](docs/gallery/04-source-evidence.png)](https://aftergreen-jira.vercel.app/#case)

## What happens when the evidence changes

| Step | What the app does | What to check |
| --- | --- | --- |
| Match | React in Forge Custom UI joins the four exports by `order_id` in the browser. Application code calculates the groups and counts. | Replace only the support export in the sample. Seven checkouts match. Line 2 of `support-late-cancellation.csv` changes CK-8041 from release review to a support hold. Two recovery candidates become one. |
| Investigate | Ask can use Forge LLMs to interpret a question. The app validates the request and checks project access before querying Jira. | In an installed project, ask *Which open Jira issues are unassigned?* Pin a live card and refresh it when ownership changes. |
| Share | Node.js resolvers store the normalized review in Forge storage. A second editor approves a specific revision. | Change the evidence after approval. The old approval no longer authorizes dispatch. |
| Dispatch | Jira issue events can flag new cancellation evidence. The owner’s dispatch rechecks risk before creating a verification task. An uncertain response is reconciled using a dispatch marker. | If Jira accepted a task but the response was lost, look for the existing task before retrying. |

### What the agent can actually do

Open a shared follow-up in Jira and ask **Aftergreen Recovery** in Rovo, *What still needs to happen here?* Its read-only Forge action checks access to the issue and reads the saved review. Ask *What’s blocking open work in this project?* and it can follow visible links up to two levels within the project. Even if someone marks the Jira issue Done, that status alone cannot establish that the warehouse released the order.

In my Jira test, the issue panel and dashboard showed the same six checkouts. Two were ready, two held, one needed verification and one was done. Rovo found the draft and pointed to the outstanding review. The person who approves the evidence and the owner who dispatches work retain control.

### When the graph and the issue disagree

I tested an issue with three Jira blocker links. Teamwork Graph returned zero matches. Aftergreen kept the three visible Jira links, marked their source, and checked their statuses. One had already been completed. The other two still needed someone’s attention.

I also connected a separate MCP client to Aftergreen’s Forge endpoint. It discovered three tools. A live call for the six-checkout follow-up returned evidence revision 2 and the same review request as Jira.

### Which issue is holding up the work?

Open a Jira issue with known links, expand **Aftergreen recovery**, then choose **Check dependencies**. Aftergreen queries Atlassian Teamwork Graph for related work, reconciles the result with current Jira links, and reopens each distinct issue using your Jira permissions. Jira’s Blocks link determines direction. **Blocked by** means someone else’s work affects this issue. **Blocks** reverses that direction. **Also linked** carries no assumption about who is waiting. Select a row to inspect the original issue.

The lookup requests up to 12 related issues in total and marks incomplete results. A missing link can reflect access, indexing delay or a result limit. An empty graph never clears a hold. The lookup is optional, and the original review stays usable if Graph is unavailable.

### Can another assistant pick up the review?

The Forge app declares three read-only tools through [Atlassian Rovo MCP](https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-mcp/). Each tool takes an explicit Jira issue key. Use a key from your own site.

| Question | Tool | What to check |
| --- | --- | --- |
| What’s the next decision? | `aftergreen-mcp-status` | On a shared follow-up, compare the revision and counts with the issue panel. On a linked simulation incident, check progress. |
| Has support raised another cancellation? | `aftergreen-cancellation-signals` | Use the linked simulation incident. Compare visible signals with the saved revision and inspect coverage before acting. |
| What else depends on this? | `aftergreen-mcp-graph` | Check link direction, Jira keys and status categories. If access fails, check dependencies from the Jira issue panel. |

An organization admin may need to approve the `read:graph:issue:jira` scope during installation. For external use, a site administrator enables the desired tools under **Atlassian Administration → Apps → Sites → Connected apps → Aftergreen**. Open the installed app in Jira first and complete any access prompt. In an MCP client, add the remote server below, select the same site and authorize with your Atlassian account.

```text
https://mcp.atlassian.com/forge/36e3b7ad-239d-41c0-a205-3c684497042a
```

Development tool names can end in `_development`. Discover the enabled names with `tools/list`, then call the status tool with an issue key such as `{"issueKey":"OPS-402"}`. The client receives the returned data. Use a client approved by your organization. These tools cannot approve a review, dispatch a Jira task, cancel an order or release a shipment.

### How I’d measure the difference

For a support lead, I’d measure time to the first **verified** customer answer and the number of cases reopened after a wrong answer. Saving two minutes of manual checking across 300 affected checkouts would return ten staff hours. That's a planning example. I haven’t measured that saving in a live store.

<details>
<summary><strong>What I tested and where the sample stops</strong></summary>

The Forge project’s 127 automated tests passed. They cover conflicting source rows, concurrent edits to the same revision, project access checks, approval invalidation and dispatch recovery. The suite runs against the app source, which is separate from this public website repository.

The browser sample lets you change the evidence and inspect the resulting decision. The simulator can also demonstrate a late cancellation in a pilot. Real Jira dispatch needs a shared review, another authorized editor and the owner's confirmation. The demo does not execute a payment or warehouse operation.

</details>

## Run this repository locally

This repository contains the public story, artwork and packaged browser sample. The Forge backend and private submission materials are separate.

Download the [site ZIP](https://github.com/wafflebytes/aftergreen/archive/refs/heads/site.zip), extract it and open `index.html`. Keep the assets folder beside it. Alternatively, serve the directory locally.

```sh
git clone https://github.com/wafflebytes/aftergreen.git
cd aftergreen
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [localhost:8080](http://127.0.0.1:8080). No build step or credentials are required.

## Artwork and credits

[The customer](docs/gallery/01-the-customer.png) · [The support desk](docs/gallery/02-the-support-desk.png) · [The canvas](docs/gallery/03-the-canvas.png) · [The cancellation](docs/gallery/04-source-evidence.png) · [The handoff](docs/gallery/05-the-handoff.png)

I built Aftergreen with help from Codex and ChatGPT. The character illustrations were created with GPT Images. The [illustration files](docs/illustrations/) include the original transparent scenes and the folder and search artwork used in the app. The site uses Allo, GSAP, Atlaskit and MX Icons. See [asset notices](assets/) for licensing details.

[Privacy](https://gist.github.com/wafflebytes/8a4012175cf94645a238b63b9baaceb0) · [Terms](https://gist.github.com/wafflebytes/79ef101f78596063443fecbb25c5dc76) · [Support](mailto:chaitanyajha.quantum@gmail.com)
