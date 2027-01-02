<p align="center"><img src="plugins/say/.claude-plugin/icon.png" width="96" alt="Say"></p>

# Say

Keep up with the people and things you care about.

Send a quick voice note to a friend, catch up on a story, or keep a little tool handy on your iPhone. Connect an assistant when you want help with your News or private lists.

**[Get Say for iPhone](https://apps.apple.com/us/app/id6845586553)** · [Explore Say](https://say.ventures) · [Get help](https://say.ventures/support)

## Try Say with an assistant

Sign in with your own Say account. Each connection has its own permissions. You can ask what’s available before making any changes.

| Where you use Say | Get started |
| --- | --- |
| ChatGPT | [Open Say in ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6accfef322248191bb7ebce64c0e273d) |
| Claude Code | [Install the Say plugin](#install-in-claude-code) |
| Claude | [Connect Say in Claude](https://claude.ai/directory/say-ventures-app) · [Setup and permissions](say-for-claude.md) |

Try asking

- “What’s in my latest Say News edition?”
- “Which private lists have I saved?”
- “Save this article to Say so I can read it this weekend.”

A connection lets the assistant request data from Say. It doesn’t automatically share a note with anyone. Enter sign-in codes only on the Say sign-in screen. Never paste a password, access token, or verification code into a chat or GitHub issue.

[Privacy](https://say.ventures/privacy) · [Support](https://say.ventures/support)

## Install in Claude Code

Run these commands in Claude Code.

```text
/plugin marketplace add deankroker/say-app
/plugin install say-ventures@say
```

Open `/mcp`, select Say, and follow the sign-in steps. If Say does not connect,
check that you are using the phone number on your Say account, then reconnect
from `/mcp`.

## For developers

This repository contains the [Claude Code marketplace](.claude-plugin/marketplace.json) and [Say plugin](plugins/say). The hosted service requires OAuth. Knowing the server URL or the public client ID does not grant access. Other MCP clients need their own approved OAuth registration. Don’t reuse another app’s credentials.

## Other downloads

[Say hey](https://apps.apple.com/us/app/say-hey-message-memory/id6767099766) is a separate Mac app for working with your own iMessage history. It has its [own Claude Code plugin](plugins/say-hey). You don’t need it to use Say.

[Older Mac releases](https://github.com/deankroker/say-app/releases) are kept here for existing users. The earlier Mac chat app used [Buzz](https://github.com/block/buzz) under Apache 2.0. Say is independent of Block.
