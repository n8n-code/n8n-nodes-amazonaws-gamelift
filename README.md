# @n8n-dev/n8n-nodes-amazonaws-gamelift

![amazonaws-gamelift Banner](banner.svg)

[![npm version](https://img.shields.io/npm/v/@n8n-dev/n8n-nodes-amazonaws-gamelift.svg)](https://www.npmjs.com/package/@n8n-dev/n8n-nodes-amazonaws-gamelift)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

**Stop writing amazonaws-gamelift API integrations by hand.**

Every time you connect n8n to amazonaws-gamelift, you waste hours mapping endpoints, defining parameters, and debugging schemas. You copy-paste from docs, fix edge cases, and pray nothing breaks.

**What if connecting n8n to amazonaws-gamelift took 5 minutes, not half a day?**

This node gives you **1+ resources** out of the box: **Default**: with full CRUD operations, typed parameters, and zero manual configuration.

---

## What You Get

- **Zero boilerplate**: Resources, operations, and fields are pre-configured and ready to use
- **Full CRUD**: Create, read, update, and delete support where the API allows it
- **Typed parameters**: No more guessing field types
- **Built-in auth**: API key authentication, ready to go
- **Declarative**: Native n8n performance, no custom execute() overhead

---

## Install

```bash
npm install @n8n-dev/n8n-nodes-amazonaws-gamelift
```

**Or in n8n:**
1. **Settings → Community Nodes → Install**
2. Search: `@n8n-dev/n8n-nodes-amazonaws-gamelift`
3. Click **Install**

---

## Quick Start

1. Install the node (above)
2. Add credentials: **amazonaws-gamelift API** → paste your API key
3. Drag the **amazonaws-gamelift** node into your workflow
4. Pick a resource → pick an operation → done.

That's it. No configuration files. No code. It just works.

---

## Resources

<details>
<summary><b>Default</b> (104 operations)</summary>

- Post Accept Match
- Post Claim Game Server
- Post Create Alias
- Post Create Build
- Post Create Fleet
- Post Create Fleet Locations
- Post Create Game Server Group
- Post Create Game Session
- Post Create Game Session Queue
- Post Create Location
- Post Create Matchmaking Configuration
- Post Create Matchmaking Rule Set
- Post Create Player Session
- Post Create Player Sessions
- Post Create Script
- Post Create Vpc Peering Authorization
- Post Create Vpc Peering Connection
- Post Delete Alias
- Post Delete Build
- Post Delete Fleet
- Post Delete Fleet Locations
- Post Delete Game Server Group
- Post Delete Game Session Queue
- Post Delete Location
- Post Delete Matchmaking Configuration
- Post Delete Matchmaking Rule Set
- Post Delete Scaling Policy
- Post Delete Script
- Post Delete Vpc Peering Authorization
- Post Delete Vpc Peering Connection
- Post Deregister Compute
- Post Deregister Game Server
- Post Describe Alias
- Post Describe Build
- Post Describe Compute
- Post Describe EC 2 Instance Limits
- Post Describe Fleet Attributes
- Post Describe Fleet Capacity
- Post Describe Fleet Events
- Post Describe Fleet Location Attributes
- Post Describe Fleet Location Capacity
- Post Describe Fleet Location Utilization
- Post Describe Fleet Port Settings
- Post Describe Fleet Utilization
- Post Describe Game Server
- Post Describe Game Server Group
- Post Describe Game Server Instances
- Post Describe Game Session Details
- Post Describe Game Session Placement
- Post Describe Game Session Queues
- Post Describe Game Sessions
- Post Describe Instances
- Post Describe Matchmaking
- Post Describe Matchmaking Configurations
- Post Describe Matchmaking Rule Sets
- Post Describe Player Sessions
- Post Describe Runtime Configuration
- Post Describe Scaling Policies
- Post Describe Script
- Post Describe Vpc Peering Authorizations
- Post Describe Vpc Peering Connections
- Post Get Compute Access
- Post Get Compute Auth Token
- Post Get Game Session Log URL
- Post Get Instance Access
- Post List Aliases
- Post List Builds
- Post List Compute
- Post List Fleets
- Post List Game Server Groups
- Post List Game Servers
- Post List Locations
- Post List Scripts
- Post List Tags For Resource
- Post Put Scaling Policy
- Post Register Compute
- Post Register Game Server
- Post Request Upload Credentials
- Post Resolve Alias
- Post Resume Game Server Group
- Post Search Game Sessions
- Post Start Fleet Actions
- Post Start Game Session Placement
- Post Start Match Backfill
- Post Start Matchmaking
- Post Stop Fleet Actions
- Post Stop Game Session Placement
- Post Stop Matchmaking
- Post Suspend Game Server Group
- Post Tag Resource
- Post Untag Resource
- Post Update Alias
- Post Update Build
- Post Update Fleet Attributes
- Post Update Fleet Capacity
- Post Update Fleet Port Settings
- Post Update Game Server
- Post Update Game Server Group
- Post Update Game Session
- Post Update Game Session Queue
- Post Update Matchmaking Configuration
- Post Update Runtime Configuration
- Post Update Script
- Post Validate Matchmaking Rule Set

</details>

---

## Why This Node?

**Without this node:**
- Hours of manual API integration
- Copy-pasting from amazonaws-gamelift docs
- Debugging auth, pagination, error handling
- Maintaining your own client code

**With this node:**
- Install → configure → use. 5 minutes.
- Auto-generated from the official amazonaws-gamelift OpenAPI spec
- Always up to date when the API changes
- Native n8n performance

---

## Auto-Generated
This node was auto-generated from the official **amazonaws-gamelift** OpenAPI specification using
[@n8n-dev/n8n-openapi-node-ultimate](https://github.com/kelvinzer0/n8n-openapi-node-ultimate),
then validated against the live API so you get accurate types and real parameters, not guesswork.

When the amazonaws-gamelift API updates, this node updates too.

---

## Support This Project

If this node saved you hours of work, consider supporting continued development, new APIs, better error handling, and faster updates.

[![Keep It Moving.](https://crypto-donate.insidexofficial.workers.dev/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0/badge)](https://n8n-code.github.io/membership/#/eyJ0aXRsZSI6IktlZXAgSXQgTW92aW5nIiwiZGVzYyI6Ik9uZSBkZXZlbG9wZXIgYnVpbHQgYSB0b29sIHRoYXQgYXV0by1nZW5lcmF0ZXNcbm44biBub2RlcyBmcm9tIGFueSBPcGVuQVBJIHNwZWMuXG5cbllvdXIgZG9uYXRpb24gZnVuZHMgbmV3IGZlYXR1cmVzLCBtb3JlIEFQSSBzdXBwb3J0LFxuYW5kIGJldHRlciB0b29saW5nIGZvciBldmVyeSBkZXZlbG9wZXIgYWZ0ZXIgeW91LiIsInRhcmdldCI6NTAwMCwiYWRkcmVzc2VzIjp7ImV0aGVyZXVtIjoiMHhmMDU1NWQ0MGRiRkI0ZTNCZjA3MDQ0MjgyQjc4RjJmRTFmNTFFZjcyIiwic29sYW5hIjoiNlpEVk5BYmpZZExEcXo4cGt3VUNHYllaNVV3QlFranB0QzU1Wk5vTFcybVUifSwiZGlzY29yZCI6Imh0dHBzOi8vZGlzY29yZC5nZy9wdERaOGU0aDkzIn0)

---

## License

MIT © [kelvinzer0](https://github.com/n8n-code)
