# Aftergreen for Jira

A customer paid during a checkout outage. Should she order again?

Aftergreen helps support and operations teams trace the payment, find the order, and check whether a cancellation changes the next step.

## Try the sample

Download this repository as a ZIP, extract it, and open `index.html` in a desktop browser. Keep the assets directory beside it. The sample runs locally and does not need a Jira account.

1. Click **How it works** to see the support desk, then **See the records together** to follow Maya’s checkout.
2. Click **Try the canvas** to open the separate 10,000-checkout simulation. Open the ledger or inspect a proposed pilot.
3. To try Maya’s seven-checkout investigation, open the investigation switcher, select **New investigation**, then **Try sample exports → Review decisions → Open investigation**.
4. In **Checkouts**, open `CK-8041`. Close the drawer and select **7 checkouts → Try a late cancellation → Review decisions**. Apply the update and open **Changes**.

## What runs here

This repository contains the interactive website and a standalone browser build. The sample uses fictional records. Local simulation results do not place orders, move money or release shipments. Use sample files for evaluation. Close or refresh the tab to discard the imported investigation.

The Jira app runs separately on Atlassian Forge. Its issue panel, dashboard, Rovo actions, shared review and dispatch require an installation. A Jira Cloud admin can use **Add to Jira** on the site to review the permissions and install.

## Credits and support

The site uses Allo, GSAP, Atlaskit and MX Icons. The relevant notices are in `assets/`. Illustrations were created using GPT Images.

[Privacy](https://gist.github.com/wafflebytes/8a4012175cf94645a238b63b9baaceb0) · [Terms](https://gist.github.com/wafflebytes/79ef101f78596063443fecbb25c5dc76) · [Support](mailto:chaitanyajha.quantum@gmail.com)
