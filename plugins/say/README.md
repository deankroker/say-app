# Say for Claude Code

Use Claude Code to read saved news, see private lists, and save articles in
your Say account. Sign in with your Say account to give Claude access to the supported tools.

## Connect Say

Run these commands in Claude Code.

```text
/plugin marketplace add deankroker/say-app
/plugin install say-ventures@say
```

Open `/mcp`, select Say, and follow the sign-in steps. If Say does not connect,
check that you are using the phone number on your Say account, then reconnect
from `/mcp`.

## Try it

- “Show me the latest edition saved in my Say News.”
- “Which private lists have I saved in Say?”
- “What topics am I following in Say News?”

You can also ask Claude to save a specific article or change your News interests.
Only the fields you ask to change should be updated.

## Additional permissions

Ask “What can I do with my current Say connection?” Tools depend on the access you approved. If your version of Say shows an extra access request in **Your Say → Settings → Assistant access**, read it before deciding. You can remove extra access there. A note prepared for review stays unsent until you confirm it in Say.

## Privacy and support

The plugin connects over HTTPS to the Say gateway at
`https://say.ventures/api/say-gateway/mcp`. Say receives the requests Claude
makes and returns the requested account data to Claude. The plugin includes
no scripts, background jobs, or bundled credentials. Say keeps saved articles and preferences until you remove them
or delete your account under Say’s retention policy. To remove Claude's
access, revoke the connection in Say.

Read the [Say privacy policy](https://say.ventures/privacy) for how Say uses
and retains account data, or contact [Say support](https://say.ventures/support)
for account, privacy, and security questions.
