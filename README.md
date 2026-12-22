[![Aftergreen for Jira. Checkout is back. Where’s my order? Open the interactive recovery canvas.](docs/product/cover.png)](https://aftergreen-jira.vercel.app/)

<p align="center"><strong><a href="https://aftergreen-jira.vercel.app/">Try the live canvas</a> &nbsp; · &nbsp; <a href="https://aftergreen-jira.vercel.app/#before">Follow Maya’s order</a> &nbsp; · &nbsp; <a href="docs/gallery/">View the gallery</a></strong></p>

# Aftergreen for Jira

**Aftergreen helps support and operations teams account for orders caught in a checkout outage.** Bring payment, order, warehouse and support exports into Jira. Open a group on the canvas, trace a decision to the exact source row and send the unresolved question to a teammate.

The interactive sample runs in your browser without a Jira account. For the Forge app, open the [live site](https://aftergreen-jira.vercel.app/) and choose **Add to Jira** as a Jira Cloud site admin.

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

### How a decision survives a handoff

The browser joins exports by `order_id`. Missing evidence, conflicting rows and explicit negative values remain distinct. Application rules determine the checkout groups. A language model can help interpret a question, but cannot approve or dispatch work.

The installed app uses Forge Custom UI, React, Forge storage and permission-checked resolvers. Updates check the saved revision. A cancellation signal can invalidate a pending dispatch. If Jira times out, a dispatch marker gives the app a way to find an existing task before posting again.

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
