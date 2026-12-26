# Say for Claude Code

Use your Say account from Claude Code to read and update your news, preferences,
lists, and apps. The plugin connects to Say over HTTPS and asks you to sign in to
your Say account. The tools Claude receives depend on the permissions granted
to that connection.

## Set up Say

```text
/plugin install say --marketplace deankroker/say-app#feature/say-unified-connector
```

After installing, open `/mcp` in Claude Code. Select the
Say server and follow the sign-in steps. For an existing connection, reconnect
to approve write access. Check the connection status in `/mcp` afterward.

This release candidate uses an owner pilot. Message search, follow-ups, and
relationship briefs require a separately approved Mac connection to the Say Hey
standalone app. Message history tools read the connected index. Where a Say tool
requires confirmation, complete the confirmation shown by Say before expecting
a change to be saved.

To disconnect, revoke the Claude connection from Say. See the [Say privacy
policy](https://say.ventures/privacy) for how Say handles account data.
