# Say for Claude Code

Use Claude Code to read saved news, see private lists, and work with apps in
your Say account. The current release requires an approved Say pilot account.
After you sign in, the tools Claude can use depend on the access you approve
in Say.

## Connect Say

Run these commands in Claude Code.

```text
/plugin marketplace add deankroker/say-app
/plugin install say-ventures@say
```

Open `/mcp`, select Say, and follow the sign-in steps. If Say does not connect,
check that you are using your approved account, then reconnect from `/mcp`.
If a tool asks you to review a change, complete that review before expecting
the change to take effect.

## Try it

- “Show me the latest edition saved in my Say News.”
- “Which private lists have I saved in Say?”
- “List the apps on my Say canvases.”

The lists and apps examples require access to those features in your Say grant.

## Privacy and support

The plugin connects over HTTPS to the Say gateway at
`https://say.ventures/api/say-gateway/mcp`. Say receives the requests Claude
makes and returns the requested account data to Claude. The plugin includes
no scripts, background jobs, or bundled credentials. The owner pilot can also
expose message history only after separate approval on the Say hey Mac app.
To remove Claude's access, revoke the connection in Say.

Read the [Say privacy policy](https://say.ventures/privacy) for how Say uses
and retains account data, or contact [Say support](https://say.ventures/support)
for account, privacy, and security questions.
