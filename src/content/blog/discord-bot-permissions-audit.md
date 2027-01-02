---
title: "How to Audit Discord Bot Permissions"
description: "What the December 2026 Collab.Land incident teaches about Discord bot permissions, and how to audit your server's bot roles, webhooks, and audit log."
pubDate: 2027-01-02
slug: discord-bot-permissions-audit
author: Rhomuel Brian Macahilig
tags: ["Discord", "Web3", "Community Moderation", "Discord Bots"]
faq:
  - question: "Does a Discord bot need Administrator permission?"
    answer: "It depends on the use case. A moderation bot that must act in every channel may get Administrator after you vet it, while a music bot only needs Send Messages, Embed Links, Connect, and Speak. If a bot doesn't need Administrator, give it only the permissions for its job, such as reading and sending messages in specific channels. Before granting Administrator, check the bot's reputation and whether other Discord servers use it. Administrator grants every permission and bypasses channel restrictions."
  - question: "Where should a Discord bot's role sit in the role list?"
    answer: "Place a bot's role above only the roles it needs to manage, and below your admin and moderator roles. Collab.Land says its bot role only needs to sit above the roles it gives out."
  - question: "Is deleting a hacked bot's messages enough?"
    answer: "No. Collab.Land warned that an existing webhook can still post after its messages are deleted. Delete the webhooks the bot created during the incident as well, then remove the malicious messages and review role changes in the audit log."
  - question: "Do I need to remove the Collab.Land bot after the December 2026 incident?"
    answer: "Collab.Land said in its December 8, 2026 report that users did not need to remove its bot, because it was running on fully renewed credentials. It still asked server admins to delete webhooks the bot created on or after December 6, turn off Administrator, and move the bot's role below admin and moderator roles."
  - question: "How long does Discord keep the audit log?"
    answer: "Discord stores audit log entries for 45 days. If you suspect a bot was compromised, review the audit log and save the relevant entries as soon as you can."
heroImage:
  src: ./images/discord-bot-permissions-audit.png
  alt: "Bot permissions panel with the Administrator toggle highlighted in amber, next to the title How to Audit Discord Bot Permissions"
draft: false
---

To audit Discord bot permissions, list every bot in Server Settings, check which bots have Administrator, and give each bot only the permissions its job needs. Then move bot roles below your admin and moderator roles and delete unused bots and webhooks. The December 2026 Collab.Land incident shows why bot permissions deserve a regular check.

## What happened in the Collab.Land Discord incident?

On December 7, 2026, an attacker used the Collab.Land bot to post malicious wallet-drainer links in some Discord communities, according to [Collab.Land's security report](https://blog.collab.land/collab-land-security-incident-what-happened-and-what-weve-done/). Web3 servers use Collab.Land to check whether members hold certain tokens and give them roles. The bot also created channels and webhooks and handed out elevated roles. Collab.Land reset the bot's credentials the same day.

Its [December 11 investigation update](https://blog.collab.land/collab-land-security-incident-investigation-update/) identified the decisive final step as a vulnerability in JSONata, a third-party JavaScript library. The attacker used it to impersonate an employee, run code on Collab.Land's servers, and obtain credentials. The attacker accessed Collab.Land's cloud infrastructure and secrets manager and read its main token-gating database, which holds community IDs, Discord IDs, public wallet addresses, and token rules. Collab.Land said it cannot determine exactly which records were read or whether information was copied.

Collab.Land also reported that the attacker drained seven of its own non-critical company wallets. Wallets that members had connected to Collab.Land were not affected by the breach itself, though members who clicked a malicious link and connected a wallet or signed a transaction there could lose funds.

Collab.Land patched the vulnerability, replaced every bot token, key, and password, and began rebuilding its infrastructure. It also unpublished an old setup guide that asked for Administrator permission, limited what each of its services can access, added round-the-clock alerts, and required core team review for infrastructure changes and releases.

## Why were bot permissions the weak point?

Bot permissions decided how much damage the attacker could do inside each server. A server owner can't control a bot provider's systems, but they can control what that bot is allowed to do.

Collab.Land said that in every affected server it reviewed, its bot had Administrator permission or a role placed above admin or moderator roles. That allowed the attacker to create channels and webhooks and give out powerful roles.

Some of that access was left over from years ago. An alpha version of Collab.Land's setup asked for Administrator, and the company said its setup flow stopped asking for it six years ago. Servers configured during that period may still have had it.

I worked as a community moderator handling Discord security for [Saints of LA](/#portfolio). The community grew from 200 to 2,500+ members, I managed 500+ support tickets, and my portfolio lists zero-incident security during minting. My guide to [securing a Discord server for an NFT mint](/blog/discord-security-nft-mint/) covers the wider checks before a launch. Bots should be part of that same review.

## How do you audit your Discord server's bot roles?

Start with the full list of bots installed on your server, then check each bot's current role and permissions. Write down the bot's name, what you use it for, and who added it.

1. Open Server Settings, then Integrations, then Bots and Apps. According to [Discord's guide to the Integrations page](https://support.discord.com/hc/en-us/articles/360045093012-Server-Integrations-Page), you can see when each bot was added, who added it, and the permissions it requested when it joined.
2. Remove bots your team no longer uses. Ask the person who added a bot before removing one you're unsure about.
3. Open Server Settings, then Roles. Select the bot's role and check its Permissions tab, plus any other roles assigned to that bot.
4. If a bot has Administrator, turn it off under Advanced Permissions and save, unless the bot truly needs it and you trust it.
5. Compare the remaining permissions with the bot provider's current setup guide. Turn off anything the bot doesn't need for the features you use.
6. Move the bot's role below admin and moderator roles.
7. Test the bot's main function, such as assigning a role to a test member.
8. Repeat the review when you add a bot, when a bot breaks, and before a launch.

One detail matters here: the Integrations page shows the permissions a bot requested when it joined. Check the current roles too, because a role may have been changed since then.

The first thing I check is whether a bot has Administrator permission. Many bots ask for it, so before I grant it, I look at the bot's activity and reputation. I check whether other Discord servers use it and whether it's trustworthy.

## What permissions does a typical Discord bot need instead of Administrator?

A typical Discord bot needs only the permissions tied to its task, such as reading a channel, sending messages, or assigning roles. [Discord says Administrator](https://support.discord.com/hc/en-us/articles/214836687-Discord-Roles-and-Permissions) grants all permissions and bypasses all channel restrictions.

Collab.Land is a useful example because it does more than post messages. It says its bot needs only five permissions:

- **View Channels:** lets the bot see channels.
- **Send Messages:** lets the bot post messages.
- **Manage Channels:** lets the bot manage and edit channels.
- **Manage Roles:** lets the bot manage and edit roles below its own.
- **Ban Members:** lets the bot ban members.

Those definitions come from [Discord's permissions documentation](https://docs.discord.com/developers/topics/permissions). Don't copy this list onto every bot. Use channel permissions to limit where a bot can act.

For people, I recommend giving Administrator to only 1 or 2 users. I also prefer a cold admin account, a separate admin account that stays unused most of the time.

Whether a bot needs Administrator depends on its use case. Many bots request it, so I only grant it after vetting the bot, and I lower its role when it doesn't truly need it.

A moderation bot is the main case where I give Administrator. It needs to be in every channel so it can flag suspicious words, scam text, insults, profanity, and similar messages. Dyno, a popular moderation bot, recommends Administrator in [its FAQ](https://docs.dyno.gg/faq) so commands don't break on channel permissions, but it also lists the exact permissions to give it if you remove Administrator. So even here, it's a choice you make on purpose, not a default.

A music bot is different. It doesn't need Administrator. [Jockie Music's FAQ](https://www.jockiemusic.com/faq) suggests Administrator only for convenience, and lists just four required permissions: Send Messages, Embed Links, Connect, and Speak. For bots like that, I give only what they need, and only in the channels where they work.

Before granting Administrator, check the bot's reputation and make sure the bot truly needs that access. The Collab.Land incident is a reason to question giving it by default. Lower bot permissions and move bot roles down wherever you can.

## Why should you check webhooks and role hierarchy too?

Webhooks can keep posting after a bot is secured, and a high bot role can give a bot control over staff roles. Checking only the Administrator toggle misses both problems.

A [webhook](https://support.discord.com/hc/en-us/articles/228383668-Intro-to-Webhooks) lets another service post automated messages to a Discord channel. The Integrations page shows who added each webhook, when, and which channel it posts to. Discord requires the [Manage Webhooks permission](https://docs.discord.com/developers/resources/webhook) to create one, and Administrator includes that permission.

1. Open Server Settings, then Integrations, then Webhooks.
2. Match each webhook to a service your team still uses.
3. Delete webhooks you don't recognize or no longer need, and keep the remaining webhook URLs private.

Discord's [role hierarchy](https://support.discord.com/hc/en-us/articles/214836687-Discord-Roles-and-Permissions) runs from top to bottom. A user with Manage Roles can only change roles below their own highest role. Collab.Land tells admins to drag its role below admin and moderator roles, while keeping it above the roles it assigns.

## What should you do if a Discord bot is compromised?

Stop the bot from acting first, then remove what it created and review every change it made. If the provider says the bot is fixed, you still need to clean up your own server.

1. Save screenshots of suspicious messages, channels, and roles.
2. Remove the bot's roles or remove the bot itself if it is still posting. Follow the provider's official instructions if it says the bot can stay.
3. Delete suspicious webhooks under Server Settings, then Integrations, then Webhooks. Collab.Land warned that deleting messages alone isn't enough because an existing webhook can still post.
4. Delete malicious messages and any unexpected channels.
5. Review the Audit Log in Server Settings. [Discord records administrative actions there](https://docs.discord.com/developers/resources/audit-log) for 45 days, so check it soon.
6. Remove admin or moderator roles that your team didn't grant.
7. Warn members through an official channel. Tell them to ignore follow-up messages offering compensation or asking them to reconnect a wallet.
8. Restore the bot with only the permissions it needs once the provider confirms the problem is fixed.

For this incident, Collab.Land specifically asked admins to delete webhooks its bot created on or after December 6, 2026, except ones they set up themselves, and to check the audit log from that date.

I saw Collab.Land post announcements about the incident in different Discord servers. I'm still an admin in one server that has the Collab.Land bot, but that server is inactive and I'm not managing it now.

Include inactive servers in your audit too. If an old server still has bots with Administrator, check those bots and reduce their permissions.

If you want help setting up safer roles, moderation, and automations, see my [community operations services](/#services) or [contact me](/#contact).
